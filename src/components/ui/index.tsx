import { cva, type VariantProps } from 'class-variance-authority'
import Link from 'next/link'
import * as React from 'react'

import { cn } from '@/lib/utils/cn'

// ---------------------------------------------------------------------------
// Button
// ---------------------------------------------------------------------------

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xs font-medium tracking-wide transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary: 'bg-charcoal text-ivory hover:bg-charcoal-800',
        accent: 'bg-bronze text-charcoal hover:bg-[#b8987a]',
        secondary: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory',
        inverse: 'bg-ivory text-charcoal hover:bg-white',
        'outline-inverse': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal',
        ghost: 'text-charcoal hover:bg-sand-200',
        link: 'px-0 text-charcoal underline decoration-sand underline-offset-4 hover:decoration-bronze',
        danger: 'border border-error text-error hover:bg-error hover:text-white',
      },
      size: {
        sm: 'h-9 px-4 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-14 px-8 text-[0.95rem]',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & VariantProps<typeof buttonVariants>

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, size, type = 'button', ...props }, ref) => (
  <button className={cn(buttonVariants({ variant, size }), className)} ref={ref} type={type} {...props} />
))
Button.displayName = 'Button'

export function ButtonLink({
  href,
  className,
  variant,
  size,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & VariantProps<typeof buttonVariants> & { href: string }) {
  const external = /^https?:\/\//.test(href)
  if (external) {
    return (
      <a className={cn(buttonVariants({ variant, size }), className)} href={href} rel="noopener noreferrer" target="_blank" {...rest}>
        {children}
      </a>
    )
  }
  return (
    <Link className={cn(buttonVariants({ variant, size }), className)} href={href} {...rest}>
      {children}
    </Link>
  )
}

// ---------------------------------------------------------------------------
// Form controls
// ---------------------------------------------------------------------------

const control =
  'block w-full rounded-xs border border-sand bg-white px-4 text-[0.95rem] text-charcoal placeholder:text-muted/80 transition-colors focus:border-charcoal focus:outline-none focus-visible:outline-2 focus-visible:outline-bronze aria-[invalid=true]:border-error disabled:bg-sand-200'

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => (
  <input className={cn(control, 'h-12', className)} ref={ref} {...props} />
))
Input.displayName = 'Input'

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => (
  <textarea className={cn(control, 'min-h-32 py-3', className)} ref={ref} {...props} />
))
Textarea.displayName = 'Textarea'

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, children, ...props }, ref) => (
  <select
    className={cn(
      control,
      'h-12 appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27 fill=%27none%27%3E%3Cpath d=%27M1 1.5 6 6.5l5-5%27 stroke=%27%231C2522%27 stroke-width=%271.5%27/%3E%3C/svg%3E")] bg-[length:12px_8px] bg-[right_1rem_center] bg-no-repeat pr-10',
      className,
    )}
    ref={ref}
    {...props}
  >
    {children}
  </select>
))
Select.displayName = 'Select'

export function Label({ className, ...props }: React.LabelHTMLAttributes<HTMLLabelElement>) {
  return <label className={cn('mb-2 block text-sm font-medium text-charcoal', className)} {...props} />
}

/** Label + control + hint + error, with ids wired for screen readers. */
export function Field({
  id,
  label,
  hint,
  error,
  required,
  children,
  className,
}: {
  id: string
  label: React.ReactNode
  hint?: React.ReactNode
  error?: string
  required?: boolean
  children: React.ReactElement<{ id?: string; 'aria-invalid'?: boolean; 'aria-describedby'?: string; required?: boolean }>
  className?: string
}) {
  const describedBy = [hint ? `${id}-hint` : null, error ? `${id}-error` : null].filter(Boolean).join(' ') || undefined
  return (
    <div className={className}>
      <Label htmlFor={id}>
        {label}
        {required ? (
          <span aria-hidden className="ml-0.5 text-bronze-700">
            *
          </span>
        ) : null}
      </Label>
      {React.cloneElement(children, { id, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy, required })}
      {hint ? (
        <p className="mt-1.5 text-sm text-muted" id={`${id}-hint`}>
          {hint}
        </p>
      ) : null}
      {error ? (
        <p className="mt-1.5 text-sm text-error" id={`${id}-error`} role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

export function Checkbox({ label, className, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: React.ReactNode }) {
  return (
    <label className={cn('flex cursor-pointer items-start gap-3 text-sm', className)}>
      <input className="mt-0.5 size-4 shrink-0 accent-charcoal" type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  )
}

// ---------------------------------------------------------------------------
// Layout & typography
// ---------------------------------------------------------------------------

export function Container({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('container-x', className)} {...props} />
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  as: Tag = 'h2',
  action,
  className,
  dark,
}: {
  eyebrow?: string | null
  title?: string | null
  intro?: string | null
  align?: 'left' | 'center'
  as?: 'h1' | 'h2'
  action?: React.ReactNode
  className?: string
  dark?: boolean
}) {
  if (!title && !eyebrow) return null
  return (
    <div className={cn('mb-12 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between', align === 'center' && 'items-center text-center md:flex-col md:items-center', className)}>
      <div className={cn('max-w-3xl', align === 'center' && 'mx-auto')}>
        {eyebrow ? <p className={cn('eyebrow mb-4', dark && 'text-bronze')}>{eyebrow}</p> : null}
        {title ? <Tag className={cn('text-4xl md:text-5xl', dark && 'text-ivory')}>{title}</Tag> : null}
        {intro ? <p className={cn('mt-5 text-lg text-muted', dark && 'text-sand')}>{intro}</p> : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}

export function Badge({ className, tone = 'neutral', ...props }: React.HTMLAttributes<HTMLSpanElement> & { tone?: 'neutral' | 'dark' | 'accent' | 'success' | 'warning' | 'error' }) {
  const tones = {
    neutral: 'bg-sand-200 text-charcoal',
    dark: 'bg-charcoal text-ivory',
    accent: 'bg-bronze text-charcoal',
    success: 'bg-[#e3ece5] text-success',
    warning: 'bg-[#f4ead9] text-bronze-700',
    error: 'bg-[#f5e1de] text-error',
  }
  return <span className={cn('inline-flex items-center rounded-xs px-2 py-0.5 text-xs font-medium tracking-wide', tones[tone], className)} {...props} />
}

export function DemoBadge({ show }: { show?: boolean | null }) {
  if (!show) return null
  return (
    <Badge className="uppercase" title="Seeded sample content – to be replaced before launch" tone="warning">
      Demonstration
    </Badge>
  )
}

export function Notice({ tone = 'info', title, children, className }: { tone?: 'info' | 'success' | 'error' | 'warning'; title?: string; children?: React.ReactNode; className?: string }) {
  const tones = {
    info: 'border-sand bg-white',
    success: 'border-success/40 bg-[#eef4ef]',
    error: 'border-error/40 bg-[#fbefed]',
    warning: 'border-bronze/50 bg-[#faf4ea]',
  }
  return (
    <div className={cn('border px-5 py-4 text-sm', tones[tone], className)} role={tone === 'error' ? 'alert' : 'status'}>
      {title ? <p className="mb-1 font-semibold">{title}</p> : null}
      {children}
    </div>
  )
}
