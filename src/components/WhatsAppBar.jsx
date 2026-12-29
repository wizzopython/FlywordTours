import { copy } from '../data/site.js'
import { WhatsAppButton } from './Button.jsx'

export default function WhatsAppBar() {
  return (
    <nav className="quick-contact" aria-label={copy.mobileActions}>
      <WhatsAppButton />
    </nav>
  )
}
