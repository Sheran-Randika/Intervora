import type { Metadata } from 'next'

import { PasswordForm, ProfileForm } from '@/components/account/AccountForms'
import { asCustomer } from '@/lib/data/account'

export const metadata: Metadata = { title: 'Profile & security' }

export default async function ProfilePage() {
  const { customer } = await asCustomer()
  return (
    <div className="space-y-14">
      <section>
        <h2 className="mb-6 font-heading text-2xl">Profile</h2>
        <ProfileForm initial={{ name: customer.name, email: customer.email, phone: customer.phone, companyName: customer.companyName, marketingConsent: customer.marketingConsent }} />
      </section>
      <section>
        <h2 className="mb-6 font-heading text-2xl">Password</h2>
        <PasswordForm />
      </section>
    </div>
  )
}
