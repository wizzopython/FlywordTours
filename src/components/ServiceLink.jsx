import { ArrowUpRight } from 'lucide-react'
import { copy } from '../data/site.js'
import { whatsappUrl } from '../lib/whatsapp.js'

export default function ServiceLink({ name, children }) {
  return (
    <a className="service-link" href={whatsappUrl(copy.serviceMessage(name))} target="_blank" rel="noopener noreferrer" aria-label={`${name} — ${copy.serviceAction}`}>
      {children}
      <ArrowUpRight className="service-arrow" size={18} aria-hidden="true" />
    </a>
  )
}
