import { Phone } from 'lucide-react'
import { Wordmark } from '../components/Header.jsx'
import SocialLinks from '../components/SocialLinks.jsx'
import { copy, site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Wordmark />
          <div className="footer-contact">
            <SocialLinks />
            <a className="footer-phone" href={`tel:${site.officePhone.replace(/[^+\d]/g, '')}`}>
              <Phone size={19} aria-hidden="true" />{copy.officePhone}<strong>{site.officePhone}</strong>
            </a>
          </div>
        </div>
        <p className="disclaimer">{copy.footerDisclaimer}</p>
      </div>
    </footer>
  )
}
