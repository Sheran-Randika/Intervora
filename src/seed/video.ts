import sharp from 'sharp'
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

export const PUBLIC_HERO_VIDEO_PATH = path.resolve(process.cwd(), 'public/videos/hero.mp4')
export const PUBLIC_HERO_VIDEO_ALT =
  'Ambient interior scene with backlit vertical fluted wall panelling and floor-to-ceiling black-framed glass overlooking a rainy forest'
export const PUBLIC_HERO_VIDEO_CREDIT = 'Hero video sourced from public/videos/hero.mp4.'
const MAX_DIRECT_HERO_BYTES = 8 * 1024 * 1024

function run(cmd: string, args: string[]) {
  return new Promise<void>((resolve, reject) => {
    const p = spawn(cmd, args, { stdio: ['ignore', 'ignore', 'pipe'] })
    let err = ''
    p.stderr.on('data', (d) => (err = (err + d).slice(-4000)))
    p.on('error', reject)
    p.on('close', (code) => (code === 0 ? resolve() : reject(new Error(`${cmd} exited ${code}: ${err}`))))
  })
}

/** True when ffmpeg (or FFMPEG_PATH) can be run. */
export async function hasFfmpeg(): Promise<boolean> {
  try {
    await run(process.env.FFMPEG_PATH || 'ffmpeg', ['-version'])
    return true
  } catch {
    return false
  }
}

/**
 * Ken Burns style background video from still images: each still slowly zooms
 * or pans, joined with cross-fades. 1280×720, ~1.7 MB for six stills.
 */
export async function renderKenBurns(stills: Buffer[]): Promise<Buffer> {
  const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'intervora-video-'))
  try {
    // 720p with a bitrate cap: it sits behind a dark overlay, so higher
    // resolution would cost bandwidth without visible gain.
    const W = 1280, H = 720, FPS = 25, SEC = 5, FADE = 1
    const inputs: string[] = []
    for (const [i, still] of stills.entries()) {
      // Pre-crop to 16:9 with headroom for the zoom.
      const img = await sharp(still).rotate().resize(Math.round(W * 1.2), Math.round(H * 1.2), { fit: 'cover' }).jpeg({ quality: 92 }).toBuffer()
      const file = path.join(tmp, `f${i}.jpg`)
      await writeFile(file, img)
      // A single still per input: zoompan itself emits SEC*FPS frames from it.
      inputs.push('-i', file)
    }
    const frames = SEC * FPS
    // Motion is a pure function of the output frame number (`on`), so it is
    // evenly paced, and kept gentle: an 8% zoom or pan over five seconds.
    const t = `(on/${frames - 1})`
    const moves = [
      `z='1+0.08*${t}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`, // slow push in
      `z='1.08-0.08*${t}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'`, // slow pull out
      `z='1.08':x='(iw-iw/zoom)*${t}':y='ih/2-(ih/zoom/2)'`, // pan right
      `z='1.08':x='(iw-iw/zoom)*(1-${t})':y='ih/2-(ih/zoom/2)'`, // pan left
    ]
    // zoompan positions its crop window on whole source pixels. On a small
    // still those one-pixel jumps show as shaking, so upscale 4x first: each
    // step is then a fraction of an output pixel and the motion looks smooth.
    const UP = 4
    const parts = stills.map((_, i) => `[${i}:v]scale=${Math.round(W * 1.2) * UP}:-2:flags=lanczos,zoompan=${moves[i % moves.length]}:d=${frames}:s=${W}x${H}:fps=${FPS},setsar=1,format=yuv420p[v${i}]`)
    let last = 'v0'
    for (let i = 1; i < stills.length; i++) {
      parts.push(`[${last}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${i * (SEC - FADE)}[x${i}]`)
      last = `x${i}`
    }
    const out = path.join(tmp, 'hero.mp4')
    await run(ffmpeg, ['-y', ...inputs, '-filter_complex', parts.join(';'), '-map', `[${last}]`, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', '30', '-maxrate', '1400k', '-bufsize', '2800k', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out])
    return await readFile(out)
  } finally {
    await rm(tmp, { recursive: true, force: true })
  }
}

/**
 * Load `public/videos/hero.mp4` when present, optimizing larger files with
 * ffmpeg (strips audio, caps to 1080p seamless 19s loop with faststart).
 */
export async function loadPublicHeroVideo(): Promise<Buffer | null> {
  if (!existsSync(PUBLIC_HERO_VIDEO_PATH)) return null
  const info = await stat(PUBLIC_HERO_VIDEO_PATH)
  if (info.size <= MAX_DIRECT_HERO_BYTES || !(await hasFfmpeg())) {
    return readFile(PUBLIC_HERO_VIDEO_PATH)
  }
  const ffmpeg = process.env.FFMPEG_PATH || 'ffmpeg'
  const tmp = await mkdtemp(path.join(os.tmpdir(), 'intervora-hero-opt-'))
  try {
    const out = path.join(tmp, 'hero-optimized.mp4')
    await run(ffmpeg, [
      '-y',
      '-i',
      PUBLIC_HERO_VIDEO_PATH,
      '-t',
      '20',
      '-an',
      '-filter_complex',
      "[0:v]scale='min(1920,iw)':-2:flags=lanczos,split=2[a][b];[a]trim=start=0:end=1,setpts=PTS-STARTPTS[head];[b]trim=start=1:end=20,setpts=PTS-STARTPTS[body];[body][head]xfade=transition=fade:duration=1:offset=18,format=yuv420p[v]",
      '-map',
      '[v]',
      '-c:v',
      'libx264',
      '-preset',
      'slow',
      '-crf',
      '25',
      '-maxrate',
      '2000k',
      '-bufsize',
      '4000k',
      '-pix_fmt',
      'yuv420p',
      '-movflags',
      '+faststart',
      out,
    ])
    return await readFile(out)
  } finally {
    await rm(tmp, { recursive: true, force: true })
  }
}
