import { Breadcrumbs, Img, type Crumb } from '@/components/common'
import { Container } from '@/components/ui'
import { cn } from '@/lib/utils/cn'

/** Inner-page header: breadcrumbs, eyebrow, H1 and intro, optionally over an image. */
export function PageHeader({
  title,
  eyebrow,
  intro,
  crumbs,
  image,
  children,
  className,
}: {
  title: string
  eyebrow?: string | null
  intro?: string | null
  crumbs?: Crumb[]
  image?: unknown
  children?: React.ReactNode
  className?: string
}) {
  const dark = Boolean(image)
  return (
    <header className={cn('relative overflow-hidden', dark ? 'bg-charcoal text-ivory' : 'border-b border-sand/70 bg-ivory', className)}>
      {image ? (
        <>
          <Img className="absolute inset-0" imgClassName="opacity-60" media={image as never} priority sizes="100vw" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgba(28,37,34,0.35),rgba(28,37,34,0.85))]" />
        </>
      ) : null}
      <Container className={cn('relative', dark ? 'pb-16 pt-28 md:pb-24 md:pt-40' : 'pb-12 pt-10 md:pb-16 md:pt-14')}>
        {crumbs?.length ? <Breadcrumbs className="mb-8" dark={dark} items={crumbs} /> : null}
        <div className="max-w-3xl">
          {eyebrow ? <p className={cn('eyebrow mb-4', dark && 'text-bronze')}>{eyebrow}</p> : null}
          <h1 className={cn('text-4xl leading-tight md:text-6xl', dark && 'text-ivory')}>{title}</h1>
          {intro ? <p className={cn('mt-5 max-w-2xl text-lg leading-relaxed', dark ? 'text-sand' : 'text-muted')}>{intro}</p> : null}
        </div>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </header>
  )
}
