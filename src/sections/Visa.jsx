import { ClipboardList, FileCheck2 } from 'lucide-react'
import { WhatsAppButton } from '../components/Button.jsx'
import { copy, links } from '../data/site.js'
import { visa } from '../data/services.js'

export default function Visa() {
  const icons = [ClipboardList, FileCheck2]
  return (
    <section className="section visa" id={links.visa.slice(1)} tabIndex={-1} aria-labelledby="visa-title">
      <div className="wrap">
        <div className="section-intro">
          <h2 id="visa-title">{visa.heading}</h2>
          <p>{visa.description}</p>
        </div>
        <div className="tickets">
          {visa.tickets.map((ticket) => (
            <article className="ticket" key={ticket.name}>
              <div className="ticket-stub" aria-hidden="true">
                <strong>{ticket.duration}</strong><span>{ticket.unit}</span>
              </div>
              <div className="ticket-content">
                <h3>{ticket.name}</h3>
                <p>{ticket.description}</p>
                <WhatsAppButton variant="text" message={copy.serviceMessage(ticket.name)} aria-label={`${copy.serviceAction} — ${ticket.name}`}>
                  {copy.serviceAction}
                </WhatsAppButton>
              </div>
            </article>
          ))}
        </div>
        <ul className="visa-extras">
          {visa.items.map((item, index) => {
            const Icon = icons[index]
            return <li key={item}><Icon size={21} aria-hidden="true" />{item}</li>
          })}
        </ul>
      </div>
    </section>
  )
}
