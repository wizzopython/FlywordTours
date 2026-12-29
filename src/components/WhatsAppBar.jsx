import { Phone } from 'lucide-react'
import { copy, site } from '../data/site.js'
import { telephoneUrl } from '../lib/whatsapp.js'
import Button, { WhatsAppButton } from './Button.jsx'

export default function WhatsAppBar() {
  const office = site.phones.find(({ id }) => id === site.quickCallOffice) ?? site.phones[0]
  return (
    <nav className="quick-contact" aria-label={copy.mobileActions}>
      <WhatsAppButton>{copy.whatsapp}</WhatsAppButton>
      <Button variant="outline" href={telephoneUrl(office.number)}>
        <Phone size={17} aria-hidden="true" />{copy.call}
      </Button>
    </nav>
  )
}
