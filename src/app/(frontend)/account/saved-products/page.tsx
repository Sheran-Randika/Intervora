import type { Metadata } from 'next'
import Link from 'next/link'

import { ProductCard } from '@/components/cards'
import { asCustomer } from '@/lib/data/account'
import { getProductCards } from '@/lib/data/catalogue'

export const metadata: Metadata = { title: 'Saved products' }

export default async function SavedProductsPage() {
  const { customer } = await asCustomer()
  const ids = (customer.savedProducts ?? []).map((p) => (typeof p === 'object' ? p.id : p))
  const products = await getProductCards(ids)
  return (
    <>
      <h2 className="mb-6 font-heading text-2xl">Saved products</h2>
      {products.length ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3">{products.map((p) => <li key={p.id}><ProductCard product={p} /></li>)}</ul>
      ) : (
        <p className="text-muted">Save products while you browse to compare them later. <Link className="underline" href="/products">Browse products</Link>.</p>
      )}
    </>
  )
}
