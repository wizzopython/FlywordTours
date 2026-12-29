import { ArrowUpRight } from 'lucide-react'
import { copy, links } from '../data/site.js'
import { whatsappUrl } from '../lib/whatsapp.js'

export default function ServiceLink({ name, children }) {
  const href = whatsappUrl(copy.serviceMessage(name))
  return (
    <a className="service-link" href={href ?? links.contact} {...(href && { target: '_blank', rel: 'noopener noreferrer' })} aria-label={`${name} — ${copy.serviceAction}`}>
      {children}
      <ArrowUpRight className="service-arrow" size={18} aria-hidden="true" />
    </a>
  )
}
