import Link from 'next/link'

import { ButtonLink, Container } from '@/components/ui'

export default function NotFound() {
  return (
    <Container className="section-y max-w-2xl">
      <p className="eyebrow mb-4">404</p>
      <h1 className="text-4xl md:text-5xl">We can&apos;t find that page</h1>
      <p className="mt-4 text-lg text-muted">It may have moved, or the link may be out of date.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/products">Browse products</ButtonLink>
        <ButtonLink href="/services" variant="secondary">Our services</ButtonLink>
      </div>
      <form action="/search" className="mt-10 flex max-w-md gap-2" role="search">
        <label className="sr-only" htmlFor="nf-q">Search</label>
        <input className="h-12 flex-1 border border-sand bg-white px-3" id="nf-q" name="q" placeholder="Search the site" type="search" />
        <button className="h-12 bg-charcoal px-5 text-ivory" type="submit">Search</button>
      </form>
      <p className="mt-8 text-sm text-muted">Or <Link className="underline" href="/contact">contact us</Link>.</p>
    </Container>
  )
}
