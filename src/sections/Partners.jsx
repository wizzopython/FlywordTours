import { Handshake } from 'lucide-react'
import { WhatsAppButton } from '../components/Button.jsx'
import { copy, links } from '../data/site.js'

export default function Partners() {
  const { partners } = copy
  return (
    <section className="partners" id={links.partners.slice(1)} aria-labelledby="partners-title">
      <div className="wrap partners-layout">
        <Handshake className="partner-icon" size={32} aria-hidden="true" />
        <div>
          <h2 id="partners-title">{partners.heading}</h2>
          <p>{partners.description}</p>
        </div>
        <WhatsAppButton message={partners.message}>{partners.action}</WhatsAppButton>
      </div>
    </section>
  )
}
