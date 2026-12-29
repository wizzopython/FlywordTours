import { enquiryServices } from '../data/services.js'

export const enquiryLimits = { name: 100, phone: 32, service: 120, travelDate: 10, message: 1500 }

export function validateEnquiry(input) {
  const values = {}
  const errors = {}

  for (const [field, limit] of Object.entries(enquiryLimits)) {
    const raw = input?.[field]
    values[field] = typeof raw === 'string' ? raw.trim() : ''
    if (values[field].length > limit) errors[field] = 'invalidLength'
  }

  if (!values.name) errors.name ??= 'invalidName'
  if (!/^\+?[\d\s().-]+$/.test(values.phone) || !/^\d{7,15}$/.test(values.phone.replace(/\D/g, ''))) {
    errors.phone ??= 'invalidPhone'
  }
  if (!enquiryServices.includes(values.service)) errors.service ??= 'invalidService'
  if (values.travelDate) {
    const parsed = new Date(values.travelDate)
    if (!/^\d{4}-\d{2}-\d{2}$/.test(values.travelDate) || Number.isNaN(parsed.valueOf()) || parsed.toISOString().slice(0, 10) !== values.travelDate) {
      errors.travelDate ??= 'invalidDate'
    }
  }
  return { values, errors }
}
