import { ArrowUpRight, Mail, MapPin } from 'lucide-react'
import Button from '../components/Button.jsx'
import EnquiryForm from '../components/EnquiryForm.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'
import { copy, links, site } from '../data/site.js'
import { whatsappUrl } from '../lib/whatsapp.js'

export default function Contact() {
  const armenia = site.offices.find(({ country }) => country === 'Armenia')
  return (
    <section className="section contact" id={links.contact.slice(1)} tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div>
          <div className="section-intro">
            <h2 id="contact-title">{copy.contact.heading}</h2>
            <p>{copy.contact.description}</p>
          </div>
          <div className="contact-channels">
            {site.whatsappContacts.map((contact) => {
              const href = whatsappUrl(undefined, contact)
              return href && (
                <a key={contact.number} href={href} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon />{contact.label}
                </a>
              )
            })}
            {site.email && <a href={`mailto:${site.email}`}><Mail size={17} aria-hidden="true" />{site.email}</a>}
            {site.socials.map(({ label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a>
            ))}
          </div>
          {armenia?.mapsUrl && (
            <div className="office-location">
              <h3><MapPin size={20} aria-hidden="true" />{copy.whereToFindUs}</h3>
              <p>{armenia.address}</p>
              <iframe className="office-map" src={armenia.mapEmbedUrl} title={copy.officeMapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              <div className="office-actions">
                <Button variant="light" href={armenia.mapsUrl} target="_blank" rel="noopener noreferrer">{copy.officeMap}<ArrowUpRight size={16} aria-hidden="true" /></Button>
                <a href={armenia.directionsUrl} target="_blank" rel="noopener noreferrer">{copy.officeDirections}</a>
                <a href={armenia.listingUrl} target="_blank" rel="noopener noreferrer">{copy.officeListing}</a>
              </div>
            </div>
          )}
          <h3 className="contact-subtitle"><MapPin size={18} aria-hidden="true" />{copy.offices}</h3>
          <ul className="office-list">
            {site.offices.map(({ country }) => <li key={country}>{country}</li>)}
          </ul>
          {site.openingHours && <p>{copy.hours} · {site.openingHours}</p>}
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
