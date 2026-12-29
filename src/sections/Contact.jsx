import { MapPin, Phone } from 'lucide-react'
import EnquiryForm from '../components/EnquiryForm.jsx'
import { copy, links, site } from '../data/site.js'
import { telephoneUrl } from '../lib/whatsapp.js'

export default function Contact() {
  return (
    <section className="section contact" id={links.contact.slice(1)} tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap contact-layout">
        <div>
          <div className="section-intro">
            <h2 id="contact-title">{copy.contact.heading}</h2>
            <p>{copy.contact.description}</p>
          </div>
          <h3 className="contact-subtitle"><Phone size={17} aria-hidden="true" />{copy.phoneHeading}</h3>
          <ul className="phone-list">
            {site.phones.map(({ label, number }) => (
              <li key={label}><a href={telephoneUrl(number)}><span>{label}</span><strong>{number}</strong></a></li>
            ))}
          </ul>
          <h3 className="contact-subtitle"><MapPin size={18} aria-hidden="true" />{copy.offices}</h3>
          <ul className="office-list">
            {site.offices.map(({ country, address, mapsUrl }) => (
              <li key={country}>
                {country}
                {address && <span>{address}</span>}
                {mapsUrl && <a href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={copy.officeMapLabel(country)}>{copy.officeMap}</a>}
              </li>
            ))}
          </ul>
          {site.email && <a className="contact-email" href={`mailto:${site.email}`}>{site.email}</a>}
          {site.openingHours && <p>{copy.hours} · {site.openingHours}</p>}
        </div>
        <EnquiryForm />
      </div>
    </section>
  )
}
