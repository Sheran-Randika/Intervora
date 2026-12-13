import Link from 'next/link'

import { CompareToggle } from '@/components/catalogue/Compare'
import { Availability, Img, Price } from '@/components/common'
import { DemoBadge } from '@/components/ui'
import type { ProductCardDTO } from '@/lib/data/catalogue'
import { districtLabel } from '@/lib/localisation/sri-lanka'
import { formatDate } from '@/lib/utils/time'
import type { Post, Project, ProjectCategory } from '@/payload-types'

const MATERIAL_LABEL: Record<string, string> = {
  upvc: 'UPVC', pvc: 'PVC', wpc: 'WPC', gypsum: 'Gypsum', 'mineral-fibre': 'Mineral fibre', 'calcium-silicate': 'Calcium silicate',
  glass: 'Glass', aluminium: 'Aluminium', steel: 'Steel', 'stainless-steel': 'Stainless steel', brass: 'Brass', wood: 'Wood / MDF',
  acoustic: 'Acoustic', rubber: 'Rubber', other: 'Other',
}
export const labelFor = (v?: string | null) => (v ? (MATERIAL_LABEL[v] ?? v.replace(/-/g, ' ').replace(/^\w/, (c) => c.toUpperCase())) : '')

export function ProductCard({ product, priority, compare }: { product: ProductCardDTO; priority?: boolean; compare?: boolean }) {
  const meta = [labelFor(product.material), product.finish ? labelFor(product.finish) : null, product.colour].filter(Boolean).join(' · ')
  return (
    <article className="group relative flex flex-col">
      <Img
        aspect="aspect-square"
        imgClassName="transition-transform duration-700 ease-architect group-hover:scale-[1.04]"
        media={product.image}
        priority={priority}
        sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 50vw"
      />
      <div className="absolute left-3 top-3 flex gap-2">
        {product.salePriceMinor != null ? <span className="bg-bronze px-2 py-0.5 text-xs font-medium text-charcoal">Offer</span> : null}
        <DemoBadge show={product.isDemo} />
      </div>
      <div className="mt-4 flex flex-1 flex-col">
        {meta ? <p className="text-xs uppercase tracking-[0.12em] text-muted">{meta}</p> : null}
        <h3 className="mt-1.5 font-heading text-[1.05rem] font-semibold leading-snug">
          <Link className="after:absolute after:inset-0" href={`/products/${product.slug}`}>
            {product.title}
          </Link>
        </h3>
        <div className="mt-auto pt-3">
          <Price priceMinor={product.priceMinor} pricingUnit={product.pricingUnit} salePriceMinor={product.salePriceMinor} sellingMode={product.sellingMode} size="sm" />
          <div className="mt-1 flex items-center justify-between gap-2">
            <Availability value={product.availability} />
            {product.variantCount > 1 ? <span className="text-xs text-muted">{product.variantCount} options</span> : null}
          </div>
          {compare ? <CompareToggle className="mt-2" id={product.id} title={product.title} /> : null}
        </div>
      </div>
    </article>
  )
}

type ProjectLike = Pick<Project, 'id' | 'title' | 'slug' | 'summary' | 'coverImage' | 'categories' | 'location' | 'completedAt' | 'isDemo'>

export function projectLocation(p: Pick<Project, 'location'>) {
  if (!p.location?.showLocation) return null
  return [p.location.city, districtLabel(p.location.district)].filter(Boolean).join(', ') || null
}

export function ProjectCard({ project, size = 'md', priority, aspect }: { project: ProjectLike; size?: 'md' | 'lg'; priority?: boolean; aspect?: string }) {
  const cats = (project.categories ?? []).filter((c): c is ProjectCategory => typeof c === 'object').map((c) => c.title)
  const loc = projectLocation(project)
  return (
    <article className="group relative">
      <Img
        aspect={aspect ?? (size === 'lg' ? 'aspect-[4/5] md:aspect-[3/2]' : 'aspect-[4/5]')}
        imgClassName="transition-transform duration-[1200ms] ease-architect group-hover:scale-[1.04]"
        media={project.coverImage}
        priority={priority}
        sizes={size === 'lg' ? '(min-width: 1024px) 60vw, 100vw' : '(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw'}
      />
      <div className="mt-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.12em] text-muted">{[cats[0], loc].filter(Boolean).join(' · ')}</p>
          <h3 className="mt-1.5 font-heading text-xl font-semibold">
            <Link className="after:absolute after:inset-0" href={`/projects/${project.slug}`}>
              {project.title}
            </Link>
          </h3>
        </div>
        <DemoBadge show={project.isDemo} />
      </div>
    </article>
  )
}

type PostLike = Pick<Post, 'id' | 'title' | 'slug' | 'excerpt' | 'heroImage' | 'type' | 'publishedAt' | 'isDemo'>

const POST_TYPE: Record<string, string> = { inspiration: 'Inspiration', guide: 'Installation guide', comparison: 'Comparison', maintenance: 'Maintenance', news: 'News' }

export function PostCard({ post }: { post: PostLike }) {
  return (
    <article className="group relative">
      <Img aspect="aspect-[3/2]" imgClassName="transition-transform duration-700 group-hover:scale-[1.04]" media={post.heroImage} sizes="(min-width: 1024px) 33vw, 100vw" />
      <p className="mt-4 text-xs uppercase tracking-[0.12em] text-muted">
        {POST_TYPE[post.type ?? 'inspiration']}
        {post.publishedAt ? ` · ${formatDate(post.publishedAt)}` : ''}
      </p>
      <h3 className="mt-1.5 font-heading text-xl font-semibold">
        <Link className="after:absolute after:inset-0" href={`/blog/${post.slug}`}>
          {post.title}
        </Link>
      </h3>
      {post.excerpt ? <p className="mt-2 line-clamp-2 text-muted">{post.excerpt}</p> : null}
      <DemoBadge show={post.isDemo} />
    </article>
  )
}
