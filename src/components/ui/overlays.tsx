'use client'

import { X } from 'lucide-react'
import { Accordion as AccordionPrimitive, Dialog as DialogPrimitive } from 'radix-ui'
import * as React from 'react'

import { cn } from '@/lib/utils/cn'

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogClose = DialogPrimitive.Close
export const DialogTitle = DialogPrimitive.Title
export const DialogDescription = DialogPrimitive.Description

export function DialogContent({
  className,
  children,
  title,
  description,
  hideTitle,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & { title: string; description?: string; hideTitle?: boolean }) {
  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-charcoal/60 data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
      <DialogPrimitive.Content
        className={cn(
          'fixed left-1/2 top-1/2 z-50 max-h-[90vh] w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto bg-ivory p-6 shadow-2xl focus:outline-none data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in md:p-8',
          className,
        )}
        {...props}
      >
        <DialogPrimitive.Title className={cn('font-heading text-2xl', hideTitle && 'sr-only')}>{title}</DialogPrimitive.Title>
        {description ? <DialogPrimitive.Description className="mt-2 text-muted">{description}</DialogPrimitive.Description> : <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>}
        {children}
        <DialogPrimitive.Close className="absolute right-4 top-4 inline-flex size-10 items-center justify-center hover:bg-sand-200" aria-label="Close">
          <X className="size-5" />
        </DialogPrimitive.Close>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  )
}

/** Side drawer built on Radix Dialog (focus trap, Esc to close, scroll lock). */
export function Sheet({
  open,
  onOpenChange,
  side = 'right',
  title,
  children,
  className,
  trigger,
  header,
  footer,
}: {
  open?: boolean
  onOpenChange?: (open: boolean) => void
  side?: 'left' | 'right'
  title: string
  children: React.ReactNode
  className?: string
  trigger?: React.ReactNode
  /** Replaces the visible title in the top bar (the title stays as the accessible name). */
  header?: React.ReactNode
  /** Pinned below the scrolling body, padded for the home indicator. */
  footer?: React.ReactNode
}) {
  return (
    <DialogPrimitive.Root onOpenChange={onOpenChange} open={open}>
      {trigger ? <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger> : null}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-charcoal/50 backdrop-blur-[2px] data-[state=closed]:animate-fade-out data-[state=open]:animate-fade-in" />
        <DialogPrimitive.Content
          className={cn(
            'fixed top-0 z-50 flex h-dvh w-[min(100vw,26rem)] flex-col bg-ivory shadow-2xl focus:outline-none',
            side === 'right'
              ? 'right-0 data-[state=closed]:animate-sheet-out-right data-[state=open]:animate-sheet-in-right'
              : 'left-0 data-[state=closed]:animate-sheet-out-left data-[state=open]:animate-sheet-in-left',
            className,
          )}
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-sand px-5">
            <DialogPrimitive.Title className={cn('font-heading text-lg', header && 'sr-only')}>{title}</DialogPrimitive.Title>
            {header}
            <DialogPrimitive.Description className="sr-only">{title}</DialogPrimitive.Description>
            <DialogPrimitive.Close className="inline-flex size-11 items-center justify-center hover:bg-sand-200" aria-label="Close">
              <X className="size-5" />
            </DialogPrimitive.Close>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain">{children}</div>
          {footer ? <div className="shrink-0 border-t border-sand bg-ivory p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))]">{footer}</div> : null}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export const Accordion = AccordionPrimitive.Root

export function AccordionItem({ value, title, children, className }: { value: string; title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <AccordionPrimitive.Item className={cn('border-b border-sand', className)} value={value}>
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-6 py-6 text-left font-heading text-lg font-medium md:text-xl">
          {title}
          <span aria-hidden className="relative size-4 shrink-0">
            <span className="absolute left-0 top-1/2 h-px w-4 bg-charcoal" />
            <span className="absolute left-1/2 top-0 h-4 w-px bg-charcoal transition-transform duration-300 group-data-[state=open]:scale-y-0" />
          </span>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content className="overflow-hidden pb-6 pr-10 text-muted">{children}</AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}
