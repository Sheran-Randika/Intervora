import type { Payload } from 'payload'

async function companyName(payload?: Payload) {
  if (!payload) return '[COMPANY_NAME]'
  const s = await payload.findGlobal({ slug: 'site-settings', depth: 0, overrideAccess: true }).catch(() => null)
  return s?.companyName || '[COMPANY_NAME]'
}

export async function Logo({ payload }: { payload?: Payload }) {
  const name = await companyName(payload)
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      <span style={{ fontFamily: 'Manrope, Inter, sans-serif', fontWeight: 700, fontSize: 26, letterSpacing: '0.14em', textTransform: 'uppercase' }}>
        {name}
      </span>
      <span style={{ fontSize: 12, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#A78660' }}>Business console</span>
    </div>
  )
}

export function Icon() {
  return (
    <svg aria-hidden="true" height="28" viewBox="0 0 32 32" width="28">
      <rect fill="#1C2522" height="32" width="32" />
      <path d="M8 24V8h4v16zM14 24V8h4v16zM20 24V12h4v12z" fill="#A78660" />
    </svg>
  )
}
