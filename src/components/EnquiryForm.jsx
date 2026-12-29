import { useEffect, useRef, useState } from 'react'
import { Send } from 'lucide-react'
import { enquiryServiceGroups } from '../data/services.js'
import { formCopy as copy, links } from '../data/site.js'
import { enquiryLimits, validateEnquiry } from '../lib/enquiry.js'
import Button from './Button.jsx'

function Field({ name, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="field-error">{error}</p>}
    </div>
  )
}

export default function EnquiryForm() {
  const [errors, setErrors] = useState({})
  const [ready, setReady] = useState(false)
  const [status, setStatus] = useState('')
  const saving = useRef(false)
  const invalidField = useRef(null)

  useEffect(() => { setReady(true) }, [])

  async function submit(event) {
    event.preventDefault()
    if (saving.current) return
    const form = event.currentTarget
    const inputs = Object.fromEntries(new FormData(form))
    const { values, errors: nextErrors } = validateEnquiry(inputs)
    if (form.elements.travelDate.validity.badInput) nextErrors.travelDate = 'invalidDate'
    const firstInvalid = Object.keys(nextErrors)[0]
    setStatus('')
    setErrors(Object.fromEntries(Object.entries(nextErrors).map(([field, error]) => [field, copy[error]])))
    if (firstInvalid) {
      invalidField.current = form.elements[firstInvalid]
      requestAnimationFrame(() => invalidField.current?.focus())
      return
    }
    invalidField.current = null
    saving.current = true
    setStatus('pending')
    try {
      const response = await fetch(links.enquiryApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website: inputs.website }),
      })
      if ([404, 405, 503].includes(response.status)) {
        setStatus('unavailable')
      } else if (response.status === 201 && (await response.json()).saved === true) {
        form.reset()
        setStatus('success')
      } else {
        setStatus('failed')
      }
    } catch {
      setStatus('failed')
    } finally {
      saving.current = false
    }
  }

  function props(name) {
    return {
      id: name,
      name,
      'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': errors[name] ? `${name}-error` : undefined,
    }
  }

  return (
    <form className="enquiry-form" onSubmit={submit} noValidate aria-describedby="enquiry-instruction">
      <h3>{copy.heading}</h3>
      <fieldset className="form-grid" disabled={status === 'pending'}>
        <Field name="name" label={copy.name} error={errors.name}>
          <input {...props('name')} type="text" maxLength={enquiryLimits.name} placeholder={copy.namePlaceholder} autoComplete="name" required />
        </Field>
        <Field name="phone" label={copy.phone} error={errors.phone}>
          <input {...props('phone')} type="tel" maxLength={enquiryLimits.phone} placeholder={copy.phonePlaceholder} autoComplete="tel" required />
        </Field>
        <Field name="service" label={copy.service} error={errors.service}>
          <select {...props('service')} defaultValue="" required>
            <option value="" disabled>{copy.servicePlaceholder}</option>
            {enquiryServiceGroups.map(({ label, options }) => (
              <optgroup key={label} label={label}>
                {options.map((service) => <option key={service}>{service}</option>)}
              </optgroup>
            ))}
          </select>
        </Field>
        <Field name="travelDate" label={copy.travelDate} error={errors.travelDate}>
          <input {...props('travelDate')} type="date" />
        </Field>
        <Field name="message" label={copy.message} error={errors.message}>
          <textarea {...props('message')} rows={3} maxLength={enquiryLimits.message} placeholder={copy.messagePlaceholder} />
        </Field>
      </fieldset>
      <input name="website" type="text" hidden tabIndex={-1} autoComplete="off" />
      <p id="enquiry-instruction">{copy.instruction}</p>
      <Button type="submit" disabled={!ready || status === 'pending'}><Send size={17} aria-hidden="true" />{status === 'pending' ? copy.pending : copy.submit}</Button>
      <div className="enquiry-status" role="status">{status && status !== 'pending' && copy[status]}</div>
    </form>
  )
}
