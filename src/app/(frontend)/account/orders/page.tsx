import type { Metadata } from 'next'
import Link from 'next/link'

import { Pagination } from '@/components/common/Pagination'
import { statusLabel } from '@/lib/commerce/order-status'
import { findOwn } from '@/lib/data/account'
import { formatLKR } from '@/lib/money'
import { formatDate } from '@/lib/utils/time'
import type { Order } from '@/payload-types'

export const metadata: Metadata = { title: 'Orders' }

type Props = { searchParams: Promise<{ page?: string }> }

export default async function OrdersPage({ searchParams }: Props) {
  const page = Math.max(1, Number((await searchParams).page) || 1)
  const orders = await findOwn<Order>('orders', { page, limit: 15 })
  if (!orders.docs.length) return <p className="text-muted">You have not placed any orders yet. <Link className="underline" href="/products">Browse products</Link>.</p>
  return (
    <>
      <h2 className="mb-6 font-heading text-2xl">Orders</h2>
      <table className="w-full text-sm">
        <caption className="sr-only">Your orders</caption>
        <thead><tr className="border-b border-sand text-left text-muted"><th className="py-2 font-normal" scope="col">Order</th><th className="hidden py-2 font-normal sm:table-cell" scope="col">Date</th><th className="py-2 font-normal" scope="col">Status</th><th className="py-2 text-right font-normal" scope="col">Total</th></tr></thead>
        <tbody className="divide-y divide-sand">
          {orders.docs.map((o) => (
            <tr key={o.id}>
              <td className="py-3"><Link className="font-medium underline-offset-4 hover:underline" href={`/account/orders/${o.id}`}>{o.reference}</Link></td>
              <td className="hidden py-3 sm:table-cell">{formatDate(o.createdAt)}</td>
              <td className="py-3">{statusLabel(o.status)}</td>
              <td className="py-3 text-right tabular-nums">{formatLKR(o.totalMinor)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination basePath="/account/orders" page={page} totalPages={orders.totalPages} />
    </>
  )
}
