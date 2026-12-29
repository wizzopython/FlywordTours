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
      <div className="wrap">
        <div className="contact-head">
          <div className="section-intro">
            <h2 id="contact-title">{copy.contact.heading}</h2>
            <p>{copy.contact.description}</p>
          </div>
          <ul className="contact-socials" aria-label={copy.socialNav}>
            {site.socials.map(({ label, url }) => (
              <li key={label}><a href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a></li>
            ))}
          </ul>
        </div>
        <ul className="contact-tiles">
          {site.whatsappContacts.map((contact) => (
            <li key={contact.number}>
              <a href={whatsappUrl(undefined, contact)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon /><span>{contact.label}<strong>{contact.number}</strong></span>
              </a>
            </li>
          ))}
          {site.email && (
            <li><a href={`mailto:${site.email}`}><Mail aria-hidden="true" /><span>{copy.emailLabel}<strong>{site.email}</strong></span></a></li>
          )}
        </ul>
        <div className="contact-layout">
          <div className="office-location">
            <h3>{copy.whereToFindUs}</h3>
            <p><MapPin size={18} aria-hidden="true" />{armenia.address}</p>
            <iframe className="office-map" src={armenia.mapEmbedUrl} title={copy.officeMapTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <div className="office-actions">
              <Button href={armenia.directionsUrl} target="_blank" rel="noopener noreferrer">{copy.officeDirections}</Button>
              <Button variant="outline" href={armenia.mapsUrl} target="_blank" rel="noopener noreferrer">{copy.officeMap}</Button>
              <Button variant="outline" href={armenia.listingUrl} target="_blank" rel="noopener noreferrer">{copy.officeListing}</Button>
            </div>
            {site.openingHours && <p>{copy.hours} · {site.openingHours}</p>}
          </div>
          <EnquiryForm />
        </div>
      </div>
    </section>
  )
}
