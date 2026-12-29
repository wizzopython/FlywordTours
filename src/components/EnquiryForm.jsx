import { useEffect, useRef, useState } from 'react'
import { enquiryServiceGroups, enquiryServices } from '../data/services.js'
import { formCopy as copy } from '../data/site.js'
import { enquiryMessage, whatsappUrl } from '../lib/whatsapp.js'
import Button from './Button.jsx'
import WhatsAppIcon from './WhatsAppIcon.jsx'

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
  const invalidField = useRef(null)

  useEffect(() => { setReady(true) }, [])

  function submit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const values = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, value.trim()]))
    const nextErrors = {}
    if (!values.name) nextErrors.name = copy.invalidName
    if (!/^\+?[\d\s().-]+$/.test(values.phone) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, ''))) {
      nextErrors.phone = copy.invalidPhone
    }
    if (!enquiryServices.includes(values.service)) nextErrors.service = copy.invalidService
    if (form.elements.travelDate.validity.badInput) nextErrors.travelDate = copy.invalidDate
    const firstInvalid = Object.keys(nextErrors)[0]
    setErrors(nextErrors)
    if (firstInvalid) {
      invalidField.current = form.elements[firstInvalid]
      requestAnimationFrame(() => invalidField.current?.focus())
      return
    }
    invalidField.current = null
    window.open(whatsappUrl(enquiryMessage(values)), '_blank', 'noopener,noreferrer')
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
      <div className="form-grid">
        <Field name="name" label={copy.name} error={errors.name}>
          <input {...props('name')} type="text" placeholder={copy.namePlaceholder} autoComplete="name" required />
        </Field>
        <Field name="phone" label={copy.phone} error={errors.phone}>
          <input {...props('phone')} type="tel" placeholder={copy.phonePlaceholder} autoComplete="tel" required />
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
          <textarea {...props('message')} rows={3} placeholder={copy.messagePlaceholder} />
        </Field>
      </div>
      <p id="enquiry-instruction">{copy.instruction}</p>
      <Button type="submit" disabled={!ready}><WhatsAppIcon />{copy.submit}</Button>
    </form>
  )
}
