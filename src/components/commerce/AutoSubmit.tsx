'use client'

import { useEffect, useRef } from 'react'

import { Button } from '@/components/ui'

/** Posts a server-signed form to the payment gateway; a visible button is the no-JS fallback. */
export function AutoSubmitForm({ action, fields, label }: { action: string; fields: Record<string, string>; label: string }) {
  const ref = useRef<HTMLFormElement>(null)
  useEffect(() => {
    const t = setTimeout(() => ref.current?.submit(), 600)
    return () => clearTimeout(t)
  }, [])
  return (
    <form action={action} method="post" ref={ref}>
      {Object.entries(fields).map(([k, v]) => <input key={k} name={k} type="hidden" value={v} />)}
      <Button size="lg" type="submit">{label}</Button>
    </form>
  )
}
