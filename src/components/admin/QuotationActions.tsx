'use client'

import { Button, toast, useDocumentInfo, useFormFields } from '@payloadcms/ui'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

/** Workflow buttons shown on the quotation edit screen. */
export function QuotationActions() {
  const { id } = useDocumentInfo()
  const status = useFormFields(([fields]) => fields.status?.value as string | undefined)
  const version = useFormFields(([fields]) => fields.currentVersion?.value as number | undefined)
  const router = useRouter()
  const [busy, setBusy] = useState<string | null>(null)

  if (!id) return null

  async function call(action: 'send' | 'revise' | 'convert', confirmText: string) {
    if (!window.confirm(confirmText)) return
    setBusy(action)
    try {
      const res = await fetch(`/api/quotation-actions/${id}/${action}`, { method: 'POST', credentials: 'include' })
      const body = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(body.error || 'Action failed')
      toast.success(action === 'send' ? `Sent as version ${body.version}` : action === 'convert' ? 'Contract created' : 'Quotation unlocked for editing')
      if (action === 'convert' && body.contractId) router.push(`/admin/collections/contracts/${body.contractId}`)
      else router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Action failed')
    } finally {
      setBusy(null)
    }
  }

  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {status === 'draft' || status === 'revision-requested' ? (
        <Button buttonStyle="primary" disabled={!!busy} onClick={() => call('send', 'Save your changes first. Send this quotation to the customer as a new version?')} size="small">
          {busy === 'send' ? 'Sending…' : 'Send to customer'}
        </Button>
      ) : null}
      {status === 'sent' || status === 'rejected' || status === 'expired' ? (
        <Button buttonStyle="secondary" disabled={!!busy} onClick={() => call('revise', 'Unlock this quotation to prepare a revised version?')} size="small">
          Create revision
        </Button>
      ) : null}
      {status === 'accepted' ? (
        <Button buttonStyle="primary" disabled={!!busy} onClick={() => call('convert', 'Create a contract from this accepted quotation?')} size="small">
          Convert to contract
        </Button>
      ) : null}
      {version ? (
        <Button buttonStyle="secondary" el="anchor" newTab size="small" url={`/api/quotation-actions/${id}/pdf`}>
          Download PDF (v{version})
        </Button>
      ) : null}
    </div>
  )
}
