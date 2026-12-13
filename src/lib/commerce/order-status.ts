/**
 * Order lifecycle. Payment and fulfilment are tracked separately; the
 * customer-facing `status` is the single combined milestone.
 */

export const ORDER_STATUSES = [
  { value: 'pending-payment', label: 'Pending payment' },
  { value: 'payment-confirmed', label: 'Payment confirmed' },
  { value: 'processing', label: 'Processing' },
  { value: 'ready-for-pickup', label: 'Ready for pickup' },
  { value: 'dispatched', label: 'Dispatched' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'refund-requested', label: 'Refund requested' },
  { value: 'refunded', label: 'Refunded' },
] as const
export type OrderStatus = (typeof ORDER_STATUSES)[number]['value']

export const PAYMENT_STATUSES = [
  { value: 'unpaid', label: 'Unpaid' },
  { value: 'pending', label: 'Pending confirmation' },
  { value: 'paid', label: 'Paid' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
  { value: 'partially-refunded', label: 'Partially refunded' },
  { value: 'chargedback', label: 'Charged back' },
] as const
export type PaymentStatus = (typeof PAYMENT_STATUSES)[number]['value']

export const FULFILMENT_STATUSES = [
  { value: 'unfulfilled', label: 'Unfulfilled' },
  { value: 'processing', label: 'Processing' },
  { value: 'ready-for-pickup', label: 'Ready for pickup' },
  { value: 'dispatched', label: 'Dispatched' },
  { value: 'delivered', label: 'Delivered / collected' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'returned', label: 'Returned' },
] as const
export type FulfilmentStatus = (typeof FULFILMENT_STATUSES)[number]['value']

export const PAYMENT_METHODS = [
  { value: 'bank-transfer', label: 'Bank transfer' },
  { value: 'cod', label: 'Cash on delivery' },
  { value: 'payhere', label: 'Card / online payment (PayHere)' },
  { value: 'pay-at-pickup', label: 'Pay at store pickup' },
] as const
export type PaymentMethod = (typeof PAYMENT_METHODS)[number]['value']

const TRANSITIONS: Record<OrderStatus, OrderStatus[]> = {
  'pending-payment': ['payment-confirmed', 'processing', 'cancelled'],
  'payment-confirmed': ['processing', 'cancelled', 'refund-requested'],
  processing: ['ready-for-pickup', 'dispatched', 'cancelled', 'refund-requested'],
  'ready-for-pickup': ['delivered', 'cancelled', 'refund-requested'],
  dispatched: ['delivered', 'refund-requested'],
  delivered: ['refund-requested'],
  cancelled: [],
  'refund-requested': ['refunded', 'processing', 'delivered'],
  refunded: [],
}

export function canTransition(from: OrderStatus, to: OrderStatus): boolean {
  return from === to || TRANSITIONS[from].includes(to)
}

export function allowedNextStatuses(from: OrderStatus): OrderStatus[] {
  return TRANSITIONS[from]
}

/** Statuses where reserved stock must be converted to a real stock deduction. */
export function commitsStock(status: OrderStatus): boolean {
  return status === 'dispatched' || status === 'delivered' || status === 'ready-for-pickup'
}

/** Statuses where reserved stock should be returned. */
export function releasesStock(status: OrderStatus): boolean {
  return status === 'cancelled'
}

/** COD and pay-at-pickup orders may be processed before payment. */
export function mayProcessUnpaid(method: PaymentMethod): boolean {
  return method === 'cod' || method === 'pay-at-pickup' || method === 'bank-transfer'
}

export function statusLabel(value: string): string {
  return (
    [...ORDER_STATUSES, ...PAYMENT_STATUSES, ...FULFILMENT_STATUSES].find((s) => s.value === value)?.label ??
    value.replace(/-/g, ' ')
  )
}
