import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { ProductCard } from '@/components/cards'
import { Img, JsonLd, RichText } from '@/components/common'
import { Breadcrumbs } from '@/components/common'
import { Container, DemoBadge, SectionHeading } from '@/components/ui'
import { getProductCards, toMedia } from '@/lib/data/catalogue'
import { getPostBySlug } from '@/lib/data/content'
import { isDraftMode } from '@/lib/data/payload'
import { getGlobal } from '@/lib/data/site'
import { articleJsonLd, buildMetadata } from '@/lib/seo'
import { formatDate } from '@/lib/utils/time'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const p = await getPostBySlug(slug)
  if (!p) return {}
  return buildMetadata({ meta: p.meta, title: p.title, description: p.excerpt, path: `/blog/${slug}`, image: p.heroImage, type: 'article' })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug, await isDraftMode())
  if (!post) notFound()
  const site = await getGlobal('site-settings', 0)
  const products = await getProductCards((post.relatedProducts ?? []).map((p) => (typeof p === 'object' ? p.id : p)))
  const hero = toMedia(post.heroImage)
  return (
    <article>
      <JsonLd
        data={articleJsonLd({ title: post.title, description: post.excerpt, slug, image: hero?.url, publishedAt: post.publishedAt, updatedAt: post.updatedAt, author: post.authorName, publisher: site.companyName ?? '' })}
      />
      <header className="border-b border-sand/70 pb-12 pt-10">
        <Container className="max-w-3xl">
          <Breadcrumbs className="mb-8" items={[{ label: 'Home', href: '/' }, { label: 'Articles', href: '/blog' }, { label: post.title }]} />
          <p className="eyebrow mb-4">{[post.authorName, post.publishedAt ? formatDate(post.publishedAt, { dateStyle: 'long' }) : null].filter(Boolean).join(' · ')}</p>
          <h1 className="text-4xl leading-tight md:text-5xl">{post.title}</h1>
          {post.excerpt ? <p className="mt-5 text-lg text-muted">{post.excerpt}</p> : null}
          <DemoBadge show={post.isDemo} />
        </Container>
      </header>
      {post.heroImage ? (
        <Container className="mt-10 max-w-5xl">
          <Img aspect="aspect-[16/9]" media={post.heroImage} priority sizes="(min-width: 1024px) 64rem, 100vw" />
        </Container>
      ) : null}
      <Container className="section-y max-w-3xl">
        <RichText data={post.content} />
      </Container>
      {products.length ? (
        <section className="section-y bg-white">
          <Container>
            <SectionHeading eyebrow="Shop the article" title="Products mentioned" />
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">{products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}</ul>
          </Container>
        </section>
      ) : null}
    </article>
  )
}
