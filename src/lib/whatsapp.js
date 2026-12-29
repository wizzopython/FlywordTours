import { copy, formCopy, links, site } from '../data/site.js'

export function whatsappUrl(message = copy.genericMessage) {
  const number = site.whatsappNumber.replace(/[^0-9]/g, '')
  return `${links.whatsapp}${number}?text=${encodeURIComponent(message)}`
}

export function enquiryMessage({ name, phone, service, travelDate, message }) {
  const lines = [
    formCopy.greeting,
    '',
    `${formCopy.name}: ${name}`,
    `${formCopy.phone}: ${phone}`,
    `${formCopy.service}: ${service}`,
  ]
  if (travelDate) lines.push(`${formCopy.travelDateLabel}: ${travelDate}`)
  if (message) lines.push(`${formCopy.messageLabel}: ${message}`)
  return lines.join('\n')
}

export function telephoneUrl(number) {
  return `tel:${number.replace(/[^+0-9]/g, '')}`
}
