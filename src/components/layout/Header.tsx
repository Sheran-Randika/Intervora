import { getMenuCategories, getMenuServices, getGlobal } from '@/lib/data/site'
import { HeaderClient, type HeaderNavItem } from './HeaderClient'

const DEFAULT_NAV: HeaderNavItem[] = [
  { label: 'Products', href: '/products', megaMenu: 'products' },
  { label: 'Services', href: '/services', megaMenu: 'services' },
  { label: 'Projects', href: '/projects', megaMenu: 'none' },
  { label: 'Inspiration', href: '/inspiration', megaMenu: 'none' },
  { label: 'Contractors & Trade', href: '/contractors', megaMenu: 'none' },
  { label: 'About', href: '/about', megaMenu: 'none' },
  { label: 'Contact', href: '/contact', megaMenu: 'none' },
]

export async function Header() {
  const [header, site, contact, categories, services] = await Promise.all([getGlobal('header', 0), getGlobal('site-settings'), getGlobal('contact-settings', 0), getMenuCategories(), getMenuServices()])
  const nav: HeaderNavItem[] = header.navItems?.length
    ? header.navItems.map((n) => ({ label: n.label, href: n.href, megaMenu: n.megaMenu ?? 'none' }))
    : DEFAULT_NAV
  const logo = site.logo && typeof site.logo === 'object' && site.logo.url ? { url: site.logo.url, alt: site.logo.alt || site.companyName } : null

  return (
    <HeaderClient
      announcement={header.announcement ?? null}
      categories={categories}
      companyName={site.companyName}
      cta={{ label: header.ctaLabel || 'Get a Quote', href: header.ctaHref || '/request-quote' }}
      logo={logo}
      nav={nav}
      phone={contact.phone}
      services={services}
      whatsapp={contact.whatsapp}
    />
  )
}
