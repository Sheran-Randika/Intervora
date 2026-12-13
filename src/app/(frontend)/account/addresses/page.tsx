import type { Metadata } from 'next'

import { AddressBook } from '@/components/account/AccountForms'
import { asCustomer } from '@/lib/data/account'

export const metadata: Metadata = { title: 'Addresses' }

export default async function AddressesPage() {
  const { customer } = await asCustomer()
  return (
    <>
      <h2 className="mb-6 font-heading text-2xl">Addresses</h2>
      <AddressBook addresses={(customer.addresses ?? []).map(({ id: _id, ...a }) => a)} />
    </>
  )
}
