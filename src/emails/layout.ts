/**
 * Branded, responsive transactional email layout. Table-based for client
 * compatibility; inline styles only. All dynamic text is HTML-escaped.
 */

export function escapeHtml(value: unknown): string {
  return String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
}

export type EmailContent = {
  companyName: string
  heading: string
  paragraphs: string[]
  /** Key/value rows, e.g. order summary. */
  table?: { label: string; value: string }[]
  cta?: { label: string; href: string }
  footer?: string
  siteUrl: string
}

export function renderEmail(c: EmailContent): string {
  const absolute = (href: string) => (href.startsWith('http') ? href : `${c.siteUrl}${href}`)
  const rows = (c.table ?? [])
    .map(
      (r) => `<tr><td style="padding:8px 0;color:#686C68;font-size:14px;border-bottom:1px solid #EAE3D9">${escapeHtml(r.label)}</td><td style="padding:8px 0;color:#1C2522;font-size:14px;text-align:right;border-bottom:1px solid #EAE3D9">${escapeHtml(r.value)}</td></tr>`,
    )
    .join('')

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(c.heading)}</title></head>
<body style="margin:0;padding:0;background:#F7F5F0;font-family:Inter,Segoe UI,Helvetica,Arial,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#F7F5F0;padding:32px 12px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border:1px solid #D9CBB8">
<tr><td style="background:#1C2522;padding:24px 32px;color:#F7F5F0;font-size:18px;letter-spacing:.08em;text-transform:uppercase;font-weight:600">${escapeHtml(c.companyName)}</td></tr>
<tr><td style="padding:32px">
<h1 style="margin:0 0 16px;font-size:24px;line-height:1.3;color:#1C2522;font-weight:600">${escapeHtml(c.heading)}</h1>
${c.paragraphs.map((p) => `<p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#1C2522">${escapeHtml(p)}</p>`).join('')}
${rows ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:16px 0">${rows}</table>` : ''}
${c.cta ? `<p style="margin:24px 0 0"><a href="${escapeHtml(absolute(c.cta.href))}" style="display:inline-block;background:#1C2522;color:#F7F5F0;text-decoration:none;padding:14px 24px;font-size:14px;letter-spacing:.04em">${escapeHtml(c.cta.label)}</a></p>` : ''}
</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #EAE3D9;color:#686C68;font-size:12px;line-height:1.6">${escapeHtml(c.footer ?? `${c.companyName} · ${c.siteUrl.replace(/^https?:\/\//, '')}`)}</td></tr>
</table>
</td></tr></table>
</body></html>`
}

export function renderText(c: EmailContent): string {
  return [c.heading, '', ...c.paragraphs, '', ...(c.table ?? []).map((r) => `${r.label}: ${r.value}`), c.cta ? `\n${c.cta.label}: ${c.cta.href.startsWith('http') ? c.cta.href : c.siteUrl + c.cta.href}` : '']
    .join('\n')
    .trim()
}
