import { Building2, Check, Hammer, Handshake, Layers, Ruler, ShieldCheck, Truck } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'

import { PostCard, ProductCard, ProjectCard } from '@/components/cards'
import { Img, mediaSrc, RichText } from '@/components/common'
import { CalculatorLinks } from '@/components/calculators/CalculatorLinks'
import { InquiryForm } from '@/components/forms/InquiryForm'
import { BeforeAfter } from '@/components/interactive/BeforeAfter'
import { HeroVideo } from '@/components/interactive/HeroMedia'
import { Reveal } from '@/components/interactive/Reveal'
import { ButtonLink, Container, SectionHeading } from '@/components/ui'
import { Accordion, AccordionItem } from '@/components/ui/overlays'
import { getFeaturedProducts, getProductCards } from '@/lib/data/catalogue'
import { findPosts, findProjects, getServices, getTestimonials } from '@/lib/data/content'
import { getGlobal } from '@/lib/data/site'
import { cn } from '@/lib/utils/cn'
import type { Brand, Category, Faq, Page, Post, Project, Service } from '@/payload-types'

type Block = NonNullable<Page['layout']>[number]
type LinkGroup = { label?: string | null; href?: string | null } | null | undefined

const themeClass = (t?: string | null) => (t === 'dark' ? 'bg-charcoal text-ivory' : t === 'white' ? 'bg-white' : 'bg-ivory')
const isLink = (l: LinkGroup): l is { label: string; href: string } => Boolean(l?.label && l?.href)

const ids = (rel: unknown): number[] =>
  Array.isArray(rel) ? rel.map((r) => (typeof r === 'object' && r ? (r as { id: number }).id : (r as number))).filter((v) => typeof v === 'number') : []

export async function RenderBlocks({ blocks }: { blocks?: Block[] | null }) {
  if (!blocks?.length) return null
  return (
    <>
      {blocks.map((block, i) => (
        <BlockSwitch block={block} first={i === 0} key={block.id ?? i} />
      ))}
    </>
  )
}

async function BlockSwitch({ block, first }: { block: Block; first: boolean }) {
  switch (block.blockType) {
    case 'hero':
      return <HeroSection block={block} />
    case 'trustAttributes':
      return <TrustSection block={block} />
    case 'solutionTiles':
      return <SolutionTiles block={block} />
    case 'richText':
      return (
        <section className={cn('section-y', themeClass(block.theme))}>
          <Container className={block.width === 'wide' ? 'max-w-5xl' : 'max-w-3xl'}>
            <RichText dark={block.theme === 'dark'} data={block.content} />
          </Container>
        </section>
      )
    case 'imageGallery':
      return <GallerySection block={block} />
    case 'video':
      return <VideoSection block={block} />
    case 'servicesGrid':
      return <ServicesGrid block={block} />
    case 'productGrid':
      return <ProductGridSection block={block} first={first} />
    case 'projectShowcase':
      return <ProjectShowcase block={block} />
    case 'beforeAfter':
      return <BeforeAfterSection block={block} />
    case 'testimonials':
      return <TestimonialsSection block={block} />
    case 'faq':
      return <FAQSection block={block} />
    case 'statistics':
      return <StatisticsSection block={block} />
    case 'ctaBanner':
      return <CTABanner block={block} />
    case 'processTimeline':
      return <ProcessSection block={block} />
    case 'contactForm':
      return <ContactSection block={block} />
    case 'materialCalculator':
      return (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
            <CalculatorLinks only={block.calculator === 'all' ? undefined : block.calculator} />
          </Container>
        </section>
      )
    case 'brandLogos':
      return <BrandLogos block={block} />
    case 'relatedArticles':
      return <RelatedArticles block={block} />
    default:
      return null
  }
}

type B<T extends Block['blockType']> = Extract<Block, { blockType: T }>

function HeroSection({ block }: { block: B<'hero'> }) {
  const img = mediaSrc(block.image)
  const mobile = mediaSrc(block.mobileImage)
  const video = block.mediaType === 'video' ? mediaSrc(block.video) : null
  const mobileVideo = block.mediaType === 'video' ? mediaSrc(block.mobileVideo) : null
  const height = { full: 'min-h-[88svh]', large: 'min-h-[72svh]', medium: 'min-h-[56svh]' }[block.height ?? 'full']
  return (
    <section className={cn('relative flex items-end overflow-hidden bg-charcoal text-ivory', height)}>
      {img ? (
        <picture>
          {mobile ? <source media="(max-width: 767px)" srcSet={mobile.url} /> : null}
          <Image alt={img.alt} className="object-cover" fetchPriority="high" fill priority sizes="100vw" src={img.url} />
        </picture>
      ) : null}
      {video ? <HeroVideo mobileSrc={mobileVideo?.url} src={video.url} /> : null}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,37,34,0.15)_0%,rgba(28,37,34,0.35)_45%,rgba(28,37,34,0.82)_100%)]" />
      <Container className="relative pb-16 pt-32 md:pb-24">
        <div className="max-w-4xl">
          {block.eyebrow ? <p className="eyebrow mb-5 text-sand! drop-shadow-sm">{block.eyebrow}</p> : null}
          <h1 className="text-display text-ivory">{block.heading}</h1>
          {block.subheading ? <p className="mt-6 max-w-2xl text-lg leading-relaxed text-sand md:text-xl">{block.subheading}</p> : null}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            {isLink(block.primaryCta) ? (
              <ButtonLink href={block.primaryCta.href} size="lg" variant="inverse">
                {block.primaryCta.label}
              </ButtonLink>
            ) : null}
            {isLink(block.secondaryCta) ? (
              <ButtonLink href={block.secondaryCta.href} size="lg" variant="outline-inverse">
                {block.secondaryCta.label}
              </ButtonLink>
            ) : null}
            {isLink(block.tertiaryCta) ? (
              <Link className="ml-2 text-sm text-ivory underline decoration-bronze underline-offset-4" href={block.tertiaryCta.href}>
                {block.tertiaryCta.label}
              </Link>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  )
}

const TRUST_ICONS = { check: Check, layers: Layers, hammer: Hammer, building: Building2, truck: Truck, shield: ShieldCheck, ruler: Ruler, handshake: Handshake }

function TrustSection({ block }: { block: B<'trustAttributes'> }) {
  return (
    <section className="border-b border-sand bg-ivory py-14 md:py-16">
      <Container>
        {block.heading ? <h2 className="sr-only">{block.heading}</h2> : null}
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {(block.items ?? []).map((item) => {
            const Icon = TRUST_ICONS[(item.icon as keyof typeof TRUST_ICONS) ?? 'check'] ?? Check
            return (
              <li className="flex flex-col gap-3" key={item.id}>
                <Icon aria-hidden className="size-6 text-bronze" strokeWidth={1.25} />
                <p className="font-heading font-semibold">{item.title}</p>
                {item.description ? <p className="text-sm text-muted">{item.description}</p> : null}
              </li>
            )
          })}
        </ul>
      </Container>
    </section>
  )
}

function SolutionTiles({ block }: { block: B<'solutionTiles'> }) {
  const tiles = block.tiles ?? []
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tiles.map((t, i) => (
            <Reveal delay={(i % 3) * 0.08} key={t.id}>
              <Link className="group relative block overflow-hidden" href={t.href}>
                <Img aspect="aspect-[4/5]" imgClassName="transition-transform duration-[1200ms] ease-architect group-hover:scale-[1.05]" media={t.image} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(28,37,34,0.78)_100%)]" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-ivory md:p-8">
                  <h3 className="text-2xl text-ivory md:text-3xl">{t.title}</h3>
                  {t.description ? <p className="mt-2 max-w-xs text-sand">{t.description}</p> : null}
                  <span className="mt-4 inline-block border-b border-bronze pb-0.5 text-sm">Explore</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

function GallerySection({ block }: { block: B<'imageGallery'> }) {
  const images = block.images ?? []
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className={cn(block.layout === 'masonry' ? 'columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4' : 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3', block.layout === 'editorial' && 'lg:grid-cols-12')}>
          {images.map((im, i) => (
            <figure className={cn(block.layout === 'editorial' && (i % 3 === 0 ? 'lg:col-span-7' : 'lg:col-span-5'))} key={im.id}>
              <Img aspect={block.layout === 'masonry' ? (i % 3 === 1 ? 'aspect-[3/4]' : 'aspect-[4/3]') : 'aspect-[4/3]'} media={im.image} sizes="(min-width: 1024px) 40vw, 100vw" />
              {im.caption ? <figcaption className="mt-2 text-sm text-muted">{im.caption}</figcaption> : null}
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}

function VideoSection({ block }: { block: B<'video'> }) {
  const video = mediaSrc(block.video)
  const poster = mediaSrc(block.poster)
  return (
    <section className="section-y">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        {video ? (
          <video className="aspect-video w-full bg-charcoal" controls poster={poster?.url} preload="none" src={video.url}>
            <track kind="captions" />
          </video>
        ) : block.youtubeId ? (
          <details className="group relative aspect-video bg-charcoal">
            <summary className="absolute inset-0 flex cursor-pointer list-none items-center justify-center">
              {poster ? <Image alt={poster.alt} className="object-cover opacity-80" fill sizes="100vw" src={poster.url} /> : null}
              <span className="relative bg-ivory px-6 py-3 text-sm font-medium text-charcoal">Play video (loads YouTube)</span>
            </summary>
            <iframe
              allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
              loading="lazy"
              src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(block.youtubeId)}?autoplay=1`}
              title={block.heading ?? 'Video'}
            />
          </details>
        ) : null}
      </Container>
    </section>
  )
}

async function ServicesGrid({ block }: { block: B<'servicesGrid'> }) {
  const chosen = ids(block.services)
  const all = await getServices()
  const services = chosen.length ? chosen.map((id) => all.find((s) => s.id === id)).filter((s): s is Service => Boolean(s)) : all.filter((s) => s.featured).slice(0, 6)
  const dark = block.theme === 'dark'
  return (
    <section className={cn('section-y', themeClass(block.theme))}>
      <Container>
        <SectionHeading
          action={isLink(block.cta) ? <ButtonLink href={block.cta.href} variant={dark ? 'outline-inverse' : 'secondary'}>{block.cta.label}</ButtonLink> : null}
          dark={dark}
          eyebrow={block.eyebrow}
          intro={block.intro}
          title={block.heading}
        />
        <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal delay={(i % 3) * 0.08} key={s.id}>
              <article className="group relative">
                <Img aspect="aspect-[3/2]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" media={s.heroImage} sizes="(min-width: 1024px) 33vw, 100vw" />
                <h3 className={cn('mt-5 text-2xl', dark && 'text-ivory')}>
                  <Link className="after:absolute after:inset-0" href={`/services/${s.slug}`}>
                    {s.title}
                  </Link>
                </h3>
                <p className={cn('mt-2', dark ? 'text-sand' : 'text-muted')}>{s.summary}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}

async function ProductGridSection({ block, first }: { block: B<'productGrid'>; first: boolean }) {
  const limit = block.limit ?? 8
  const products =
    block.source === 'manual'
      ? await getProductCards(ids(block.products))
      : block.source === 'category' && block.category && typeof block.category === 'object'
        ? await getFeaturedProducts(limit, (block.category as Category).slug ?? undefined)
        : await getFeaturedProducts(limit)
  if (!products.length) return null
  return (
    <section className="section-y bg-white">
      <Container>
        <SectionHeading action={isLink(block.cta) ? <ButtonLink href={block.cta.href} variant="secondary">{block.cta.label}</ButtonLink> : null} eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
          {products.slice(0, limit).map((p, i) => (
            <ProductCard key={p.id} priority={first && i < 4} product={p} />
          ))}
        </div>
      </Container>
    </section>
  )
}

async function ProjectShowcase({ block }: { block: B<'projectShowcase'> }) {
  const chosen = ids(block.projects)
  const { docs } = await findProjects(chosen.length ? { ids: chosen, limit: chosen.length } : { featured: true, limit: block.limit ?? 6 })
  if (!docs.length) return null
  const dark = block.theme === 'dark'
  return (
    <section className={cn('section-y', themeClass(block.theme))}>
      <Container>
        <SectionHeading
          action={isLink(block.cta) ? <ButtonLink href={block.cta.href} variant={dark ? 'outline-inverse' : 'secondary'}>{block.cta.label}</ButtonLink> : null}
          dark={dark}
          eyebrow={block.eyebrow}
          intro={block.intro}
          title={block.heading}
        />
        {/* Editorial rows that alternate 7/5 and 5/7 columns. Every image in a row
            has the same height, so captions align and nothing overlaps. A final
            project without a partner spans the full width. */}
        <div className={cn('grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-y-16', dark && '[&_h3]:text-ivory [&_p]:text-sand')}>
          {docs.map((p, i) => {
            const alone = i === docs.length - 1 && i % 2 === 0
            const wide = i % 4 === 0 || i % 4 === 3
            const span = alone ? 'md:col-span-2 lg:col-span-12' : wide ? 'lg:col-span-7' : 'lg:col-span-5'
            const aspect = alone ? 'aspect-[4/3] md:aspect-[21/9]' : 'aspect-[4/3] lg:aspect-auto lg:h-[28rem] xl:h-[32rem]'
            return (
              <Reveal className={span} key={p.id}>
                <ProjectCard aspect={aspect} project={p as Project} size={wide || alone ? 'lg' : 'md'} />
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function BeforeAfterSection({ block }: { block: B<'beforeAfter'> }) {
  const items = (block.items ?? []).map((it) => ({ ...it, b: mediaSrc(it.before), a: mediaSrc(it.after) })).filter((it) => it.a && it.b)
  if (!items.length) return null
  return (
    <section className="section-y bg-white">
      <Container>
        <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className={cn('grid gap-10', items.length > 1 && 'lg:grid-cols-2')}>
          {items.map((it) => (
            <BeforeAfter after={it.a!} before={it.b!} key={it.id} label={it.title} />
          ))}
        </div>
      </Container>
    </section>
  )
}

async function TestimonialsSection({ block }: { block: B<'testimonials'> }) {
  const testimonials = await getTestimonials(ids(block.testimonials))
  // Only approved + consented testimonials are returned by access control; nothing renders otherwise.
  if (!testimonials.length) return null
  const dark = block.theme === 'dark'
  return (
    <section className={cn('section-y', themeClass(block.theme))}>
      <Container>
        <SectionHeading dark={dark} eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <figure className={cn('flex flex-col border-t pt-8', dark ? 'border-white/20' : 'border-sand')} key={t.id}>
              <blockquote className={cn('font-heading text-xl leading-snug', dark && 'text-ivory')}>“{t.quote}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-4">
                {mediaSrc(t.photo) ? <Img className="size-12 shrink-0 rounded-full" media={t.photo} sizes="48px" /> : null}
                <span>
                  <span className="block font-medium">{t.authorName}</span>
                  {t.authorRole ? <span className={cn('block text-sm', dark ? 'text-sand' : 'text-muted')}>{t.authorRole}</span> : null}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}

function FAQSection({ block }: { block: B<'faq'> }) {
  const faqs = (block.faqs ?? []).filter((f): f is Faq => typeof f === 'object')
  if (!faqs.length) return null
  return (
    <section className="section-y">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading ?? 'Frequently asked questions'} />
        </div>
        <div className="lg:col-span-8">
          <FaqList faqs={faqs} />
        </div>
      </Container>
    </section>
  )
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <Accordion className="border-t border-sand" collapsible type="single">
      {faqs.map((f) => (
        <AccordionItem key={f.id} title={f.question} value={String(f.id)}>
          <RichText className="text-[1rem]" data={f.answer} />
        </AccordionItem>
      ))}
    </Accordion>
  )
}

function StatisticsSection({ block }: { block: B<'statistics'> }) {
  if (!block.stats?.length) return null
  const dark = block.theme === 'dark'
  return (
    <section className={cn('section-y', themeClass(block.theme))}>
      <Container>
        <SectionHeading dark={dark} eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <dl className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {block.stats.map((s) => (
            <div className={cn('border-t pt-6', dark ? 'border-white/20' : 'border-sand')} key={s.id}>
              <dt className={cn('text-sm', dark ? 'text-sand' : 'text-muted')}>{s.label}</dt>
              <dd className={cn('mt-2 font-heading text-4xl font-semibold md:text-5xl', dark && 'text-ivory')}>{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  )
}

function CTABanner({ block }: { block: B<'ctaBanner'> }) {
  const img = mediaSrc(block.image)
  const dark = block.theme !== 'light' && block.theme !== 'white'
  return (
    <section className={cn('relative overflow-hidden', dark ? 'bg-charcoal text-ivory' : themeClass(block.theme))}>
      {img ? (
        <>
          <Image alt="" className="object-cover opacity-40" fill sizes="100vw" src={img.url} />
          <div aria-hidden className="absolute inset-0 bg-charcoal/50" />
        </>
      ) : null}
      <Container className="relative py-24 md:py-32">
        <div className="max-w-3xl">
          <h2 className={cn('text-4xl md:text-6xl', dark && 'text-ivory')}>{block.heading}</h2>
          {block.body ? <p className={cn('mt-6 text-lg', dark ? 'text-sand' : 'text-muted')}>{block.body}</p> : null}
          <div className="mt-10 flex flex-wrap gap-3">
            {isLink(block.primaryCta) ? (
              <ButtonLink href={block.primaryCta.href} size="lg" variant={dark ? 'inverse' : 'primary'}>
                {block.primaryCta.label}
              </ButtonLink>
            ) : null}
            {isLink(block.secondaryCta) ? (
              <ButtonLink href={block.secondaryCta.href} size="lg" variant={dark ? 'outline-inverse' : 'secondary'}>
                {block.secondaryCta.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  )
}

function ProcessSection({ block }: { block: B<'processTimeline'> }) {
  const dark = block.theme === 'dark'
  return (
    <section className={cn('section-y', themeClass(block.theme))}>
      <Container>
        <SectionHeading dark={dark} eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <ol className="grid gap-px overflow-hidden border border-transparent md:grid-cols-2 lg:grid-cols-3">
          {(block.steps ?? []).map((s, i) => (
            <li className={cn('relative p-8', dark ? 'bg-charcoal-800' : 'bg-white')} key={s.id}>
              <span className={cn('font-heading text-5xl font-semibold', dark ? 'text-bronze' : 'text-bronze-700')}>{String(i + 1).padStart(2, '0')}</span>
              <h3 className={cn('mt-6 text-xl', dark && 'text-ivory')}>{s.title}</h3>
              {s.description ? <p className={cn('mt-2', dark ? 'text-sand' : 'text-muted')}>{s.description}</p> : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  )
}

async function ContactSection({ block }: { block: B<'contactForm'> }) {
  const contact = await getGlobal('contact-settings', 0)
  return (
    <section className="section-y bg-white">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading eyebrow={block.eyebrow} intro={block.intro} title={block.heading ?? 'Talk to us'} />
          {block.showContactDetails ? (
            <ul className="space-y-2 text-lg">
              {contact.phone ? <li><a className="link-underline" href={`tel:${contact.phone}`}>{contact.phone}</a></li> : null}
              {contact.email ? <li><a className="link-underline" href={`mailto:${contact.email}`}>{contact.email}</a></li> : null}
            </ul>
          ) : null}
        </div>
        <div className="lg:col-span-7">
          <InquiryForm type={(block.inquiryType as 'general') ?? 'general'} />
        </div>
      </Container>
    </section>
  )
}

function BrandLogos({ block }: { block: B<'brandLogos'> }) {
  const brands = (block.brands ?? []).filter((b): b is Brand => typeof b === 'object')
  if (!brands.length) return null
  return (
    <section className="border-y border-sand py-14">
      <Container>
        {block.heading ? <p className="eyebrow mb-8 text-center">{block.heading}</p> : null}
        <ul className="flex flex-wrap items-center justify-center gap-x-14 gap-y-8">
          {brands.map((b) => {
            const logo = mediaSrc(b.logo)
            return (
              <li key={b.id}>{logo ? <Image alt={b.name} className="h-10 w-auto opacity-70 grayscale" height={40} src={logo.url} width={140} /> : <span className="font-heading text-lg text-muted">{b.name}</span>}</li>
            )
          })}
        </ul>
        {block.disclaimer ? <p className="mt-8 text-center text-xs text-muted">{block.disclaimer}</p> : null}
      </Container>
    </section>
  )
}

async function RelatedArticles({ block }: { block: B<'relatedArticles'> }) {
  const chosen = ids(block.posts)
  const { docs } = await findPosts(chosen.length ? { ids: chosen, limit: chosen.length } : { limit: block.limit ?? 3 })
  if (!docs.length) return null
  return (
    <section className="section-y">
      <Container>
        <SectionHeading action={<ButtonLink href="/blog" variant="secondary">All articles</ButtonLink>} eyebrow={block.eyebrow} intro={block.intro} title={block.heading} />
        <div className="grid gap-10 md:grid-cols-3">
          {docs.map((p) => (
            <PostCard key={p.id} post={p as Post} />
          ))}
        </div>
      </Container>
    </section>
  )
}
