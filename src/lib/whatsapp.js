import { copy, links, site } from '../data/site.js'

export function whatsappUrl(message = copy.genericMessage, contact = site.whatsappContacts[0]) {
  const number = contact?.number.replace(/\D/g, '')
  return /^\d{7,15}$/.test(number ?? '') ? `${links.whatsapp}${number}?text=${encodeURIComponent(message)}` : null
}
