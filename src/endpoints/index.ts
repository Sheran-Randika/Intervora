import type { Endpoint } from 'payload'

import { cronMaintenance } from './cron'
import { exportCsv } from './export'
import { health } from './health'
import { payhereNotify } from './payhere'
import { convertQuotation, quotationPdf, reviseQuotation, sendQuotation } from './quotations'

/**
 * Custom REST endpoints mounted under /api. Each handler performs its own
 * authentication/authorisation – see the individual files.
 */
export const endpoints: Endpoint[] = [
  { path: '/payments/payhere/notify', method: 'post', handler: payhereNotify },
  { path: '/quotation-actions/:id/send', method: 'post', handler: sendQuotation },
  { path: '/quotation-actions/:id/revise', method: 'post', handler: reviseQuotation },
  { path: '/quotation-actions/:id/convert', method: 'post', handler: convertQuotation },
  { path: '/quotation-actions/:id/pdf', method: 'get', handler: quotationPdf },
  { path: '/export/:collection', method: 'get', handler: exportCsv },
  { path: '/cron/maintenance', method: 'get', handler: cronMaintenance },
  { path: '/health', method: 'get', handler: health },
]
