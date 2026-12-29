import { ArrowUpRight } from 'lucide-react'
import { Wordmark } from '../components/Header.jsx'
import { copy, links, navigation, site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <Wordmark />
          <nav aria-label={copy.footerNav}>
            {navigation.map(({ label, href }) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <nav aria-label={copy.socialNav}>
            {site.socials.map(({ label, url }) => (
              <a key={label} href={url} target="_blank" rel="noopener noreferrer">{label}<ArrowUpRight size={15} aria-hidden="true" /></a>
            ))}
          </nav>
        </div>
        <p className="disclaimer">{copy.footerDisclaimer}</p>
        <a className="footer-credits" href={links.photoCredits}>{copy.photoCredits}</a>
      </div>
    </footer>
  )
}
