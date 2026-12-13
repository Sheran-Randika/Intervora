'use client'

import type { NumberFieldClientComponent } from 'payload'

import { FieldDescription, FieldError, FieldLabel, useField } from '@payloadcms/ui'
import { useState } from 'react'

type Props = { scale: number; decimals: number; prefix?: string; suffix?: string }

function toDisplay(value: number | null | undefined, scale: number, decimals: number) {
  if (value === null || value === undefined || Number.isNaN(value)) return ''
  const negative = value < 0
  const abs = Math.abs(value)
  const whole = Math.floor(abs / scale)
  const frac = String(abs % scale).padStart(decimals, '0').replace(/0+$/, '')
  return `${negative ? '-' : ''}${whole}${frac ? `.${frac}` : ''}`
}

/** String → integer in the smallest unit, without floating point maths. */
function toStored(input: string, scale: number, decimals: number): number | null | 'invalid' {
  const raw = input.trim().replace(/,/g, '')
  if (raw === '') return null
  const re = new RegExp(`^\\d+(\\.\\d{1,${decimals}})?$`)
  if (!re.test(raw)) return 'invalid'
  const [whole, fraction = ''] = raw.split('.')
  return Number(whole) * scale + Number(fraction.padEnd(decimals, '0'))
}

/**
 * Admin input for integer minor-unit fields. Staff type "1250.50";
 * the stored value is 125050. Also used for milli-unit measures.
 */
export const MinorUnitField: NumberFieldClientComponent = (props) => {
  const { field, path, readOnly } = props
  const { scale = 100, decimals = 2, prefix, suffix } = props as unknown as Props
  const { value, setValue, showError, errorMessage } = useField<number | null>({ path: path ?? field.name })
  const [text, setText] = useState(() => toDisplay(value, scale, decimals))
  const [localError, setLocalError] = useState<string | null>(null)

  // Sync when the form value changes externally (e.g. reset, duplicate) –
  // adjusted during render rather than in an effect.
  const [syncedValue, setSyncedValue] = useState(value)
  if (syncedValue !== value) {
    setSyncedValue(value)
    const parsed = toStored(text, scale, decimals)
    if (parsed !== value && !(parsed === null && (value === undefined || value === null))) {
      setText(toDisplay(value, scale, decimals))
    }
  }

  const label = typeof field.label === 'string' ? field.label : field.name
  const description = field.admin?.description

  return (
    <div className="field-type number" style={{ marginBottom: 'var(--base)' }}>
      <FieldLabel label={field.label ?? label} path={path} required={field.required} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        {prefix ? <span aria-hidden>{prefix}</span> : null}
        <input
          aria-label={label}
          className="field-type__input"
          disabled={readOnly}
          inputMode="decimal"
          onBlur={() => setText(toDisplay(value, scale, decimals))}
          onChange={(e) => {
            setText(e.target.value)
            const parsed = toStored(e.target.value, scale, decimals)
            if (parsed === 'invalid') {
              setLocalError(`Enter a number with up to ${decimals} decimal places`)
              return
            }
            setLocalError(null)
            setValue(parsed)
          }}
          style={{
            width: '100%',
            padding: '10px 12px',
            border: '1px solid var(--theme-elevation-150)',
            borderRadius: 2,
            background: 'var(--theme-input-bg)',
            color: 'var(--theme-text)',
          }}
          type="text"
          value={text}
        />
        {suffix ? <span aria-hidden>{suffix}</span> : null}
      </div>
      {localError ? <p style={{ color: 'var(--theme-error-500)', marginTop: 4 }}>{localError}</p> : null}
      <FieldError message={errorMessage} path={path} showError={showError} />
      {description ? <FieldDescription description={description} path={path} /> : null}
    </div>
  )
}
