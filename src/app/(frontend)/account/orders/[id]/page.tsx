import { notFound, redirect } from 'next/navigation'

import { getOrderForViewer, orderAccessPath } from '@/lib/orders/access'

type Props = { params: Promise<{ id: string }> }

/** Ownership is verified as the signed-in customer, then the shared order view is used. */
export default async function AccountOrderPage({ params }: Props) {
  const id = Number((await params).id)
  if (!Number.isInteger(id) || id < 1) notFound()
  const view = await getOrderForViewer({ id })
  if (!view || view.via !== 'customer') notFound()
  redirect(orderAccessPath({ id: view.order.id, reference: view.order.reference }, 60 * 60))
}
