'use client'

import { FileUp, Trash2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { FieldValues, Path, UseFormSetError } from 'react-hook-form'

import { Field, Input, Select, Textarea } from '@/components/ui'
import { DISTRICTS } from '@/lib/localisation/sri-lanka'

export type ActionResult<T = unknown> = { ok: true; data: T; message?: string } | { ok: false; error: string; fieldErrors?: Record<string, string> }

/** Hidden anti-spam fields: a honeypot and a render timestamp. */
export function SpamFields() {
  const [started] = useState(() => Date.now())
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Leave this empty
        <input autoComplete="off" name="website_url" tabIndex={-1} type="text" />
      </label>
      <input name="_started" readOnly type="hidden" value={started} />
    </div>
  )
}

/** Build the FormData sent to a server action: JSON payload + files + spam fields from the <form>. */
export function buildFormData(form: HTMLFormElement | null, payload: unknown, files: File[] = []): FormData {
  const fd = new FormData()
  fd.set('payload', JSON.stringify(payload))
  if (form) {
    for (const name of ['website_url', '_started', 'cf-turnstile-response']) {
      const el = form.elements.namedItem(name) as HTMLInputElement | null
      if (el) fd.set(name, el.value)
    }
  }
  for (const f of files) fd.append('files', f)
  return fd
}

export function applyServerErrors<T extends FieldValues>(result: ActionResult, setError: UseFormSetError<T>) {
  if (result.ok || !result.fieldErrors) return
  for (const [key, message] of Object.entries(result.fieldErrors)) setError(key as Path<T>, { type: 'server', message })
}

export function DistrictSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Select {...props}>
      <option value="">Select district</option>
      {DISTRICTS.map((d) => (
        <option key={d.value} value={d.value}>
          {d.label}
        </option>
      ))}
    </Select>
  )
}

export { Field, Input, Select, Textarea }

const ACCEPT_DEFAULT = '.jpg,.jpeg,.png,.webp,.heic,.pdf,.docx,.xlsx,.dwg'

/** Accessible multi-file picker with client-side size/count checks (server re-validates). */
export function FilePicker({
  id,
  label,
  hint,
  files,
  onChange,
  accept = ACCEPT_DEFAULT,
  maxFiles = 10,
  maxBytes = 15 * 1024 * 1024,
}: {
  id: string
  label: string
  hint?: string
  files: File[]
  onChange: (files: File[]) => void
  accept?: string
  maxFiles?: number
  maxBytes?: number
}) {
  const input = useRef<HTMLInputElement>(null)
  const [error, setError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)

  const add = (list: FileList | null) => {
    if (!list) return
    const incoming = [...list]
    const tooBig = incoming.find((f) => f.size > maxBytes)
    if (tooBig) {
      setError(`"${tooBig.name}" is larger than ${Math.round(maxBytes / 1024 / 1024)} MB.`)
      return
    }
    const next = [...files, ...incoming].slice(0, maxFiles)
    if (files.length + incoming.length > maxFiles) setError(`You can upload up to ${maxFiles} files.`)
    else setError(null)
    onChange(next)
  }

  return (
    <div>
      <p className="mb-2 text-sm font-medium" id={`${id}-label`}>
        {label}
      </p>
      <div
        className={`flex flex-col items-center justify-center gap-3 border border-dashed px-6 py-8 text-center transition-colors ${dragging ? 'border-charcoal bg-sand-200' : 'border-sand bg-white'}`}
        onDragLeave={() => setDragging(false)}
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          add(e.dataTransfer.files)
        }}
      >
        <FileUp aria-hidden className="size-6 text-bronze" />
        <p className="text-sm text-muted">Drag files here, or</p>
        <button className="border border-charcoal px-4 py-2 text-sm hover:bg-charcoal hover:text-ivory" onClick={() => input.current?.click()} type="button">
          Choose files
        </button>
        <input accept={accept} aria-describedby={`${id}-hint`} aria-labelledby={`${id}-label`} className="sr-only" id={id} multiple onChange={(e) => add(e.target.files)} ref={input} type="file" />
        <p className="text-xs text-muted" id={`${id}-hint`}>
          {hint ?? `Photos, PDF, Word, Excel or DWG. Up to ${maxFiles} files, ${Math.round(maxBytes / 1024 / 1024)} MB each.`}
        </p>
      </div>
      {error ? (
        <p className="mt-2 text-sm text-error" role="alert">
          {error}
        </p>
      ) : null}
      {files.length ? (
        <ul className="mt-3 divide-y divide-sand border border-sand bg-white">
          {files.map((f, i) => (
            <li className="flex items-center justify-between gap-3 px-4 py-2 text-sm" key={`${f.name}-${i}`}>
              <span className="truncate">
                {f.name} <span className="text-muted">({Math.ceil(f.size / 1024)} KB)</span>
              </span>
              <button aria-label={`Remove ${f.name}`} className="inline-flex size-8 items-center justify-center hover:bg-sand-200" onClick={() => onChange(files.filter((_, n) => n !== i))} type="button">
                <Trash2 className="size-4" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

/** Cloudflare Turnstile widget – rendered only when a site key is configured. */
export function Turnstile() {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!siteKey || !ref.current) return
    const id = 'cf-turnstile-script'
    if (!document.getElementById(id)) {
      const s = document.createElement('script')
      s.id = id
      s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js'
      s.async = true
      s.defer = true
      document.head.appendChild(s)
    }
  }, [siteKey])
  if (!siteKey) return null
  return <div className="cf-turnstile" data-sitekey={siteKey} data-theme="light" ref={ref} />
}

export function SuccessPanel({ title, reference, children }: { title: string; reference?: string; children?: React.ReactNode }) {
  return (
    <div className="border border-sand bg-white p-8 md:p-10" role="status">
      <p className="eyebrow">Received</p>
      <h2 className="mt-3 text-3xl">{title}</h2>
      {reference ? (
        <p className="mt-4 text-lg">
          Your reference: <strong className="font-semibold tracking-wide">{reference}</strong>
        </p>
      ) : null}
      <div className="mt-4 text-muted">{children}</div>
    </div>
  )
}
