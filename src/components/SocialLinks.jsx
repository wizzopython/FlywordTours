import { Facebook, Instagram, Youtube } from 'lucide-react'
import { copy, site } from '../data/site.js'

function GoogleIcon({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M19.2 6.4A9 9 0 1 0 21 12h-8.6" /></svg>
}

function YandexIcon({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" aria-hidden="true"><path d="M16 22V2h-3.2a5.4 5.4 0 0 0-.6 10.8H16M12 12.8 7 22" /></svg>
}

const icons = { Instagram, Facebook, YouTube: Youtube, Google: GoogleIcon, Yandex: YandexIcon }

export default function SocialLinks() {
  return (
    <ul className="social-links" aria-label={copy.socialNav}>
      {site.socials.map(({ label, url }) => {
        const Icon = icons[label]
        return <li key={label}><a href={url} target="_blank" rel="noopener noreferrer"><Icon size={19} aria-hidden="true" />{label}</a></li>
      })}
    </ul>
  )
}
