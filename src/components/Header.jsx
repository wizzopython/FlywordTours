import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { copy, links, navigation, site } from '../data/site.js'
import { WhatsAppButton } from './Button.jsx'
import { whatsappUrl } from '../lib/whatsapp.js'

export function Wordmark() {
  return (
    <a className="wordmark" href={links.home}>
      <img className="wordmark-logo" src={site.logo} alt="" width="58" height="58" />
      <img className="wordmark-text" src={site.logoText} alt={site.name} width="753" height="220" />
    </a>
  )
}

export default function Header() {
  const contactLabel = whatsappUrl() ? copy.whatsapp : copy.enquiry
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 56rem)')
    const closeOnDesktop = (event) => { if (event.matches) setOpen(false) }
    desktop.addEventListener('change', closeOnDesktop)
    return () => desktop.removeEventListener('change', closeOnDesktop)
  }, [])

  function onKeyDown(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  function followLink(event) {
    setOpen(false)
    document.getElementById(event.currentTarget.hash.slice(1))?.focus({ preventScroll: true })
  }

  return (
    <header className="site-header" onKeyDown={onKeyDown}>
      <div className="wrap header-inner">
        <Wordmark />
        <button
          ref={toggle}
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="main-nav"
          aria-label={open ? copy.menuClose : copy.menuOpen}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="main-nav" className={`main-nav ${open ? 'is-open' : ''}`} aria-label={copy.navLabel}>
          {navigation.map(({ label, href }) => <a key={href} href={href} onClick={followLink}>{label}</a>)}
          <WhatsAppButton className="menu-whatsapp" onClick={() => setOpen(false)}>{contactLabel}</WhatsAppButton>
        </nav>
        <WhatsAppButton className="header-whatsapp">{contactLabel}</WhatsAppButton>
      </div>
    </header>
  )
}
