import { Send } from 'lucide-react'
import { copy, links } from '../data/site.js'
import { whatsappUrl } from '../lib/whatsapp.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Button({ variant = 'primary', className = '', href, children, ...props }) {
  const classes = `button button--${variant} ${className}`
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button className={classes} {...props}>{children}</button>
}

export function WhatsAppButton({ message, children, ...props }) {
  const href = whatsappUrl(message)
  return (
    <Button href={href ?? links.contact} {...(href && { target: '_blank', rel: 'noopener noreferrer' })} {...props}>
      {href ? <WhatsAppIcon /> : <Send size={17} aria-hidden="true" />}
      {children ?? (href ? copy.chat : copy.enquiry)}
    </Button>
  )
}
