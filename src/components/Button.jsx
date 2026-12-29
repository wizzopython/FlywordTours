import { copy } from '../data/site.js'
import { whatsappUrl } from '../lib/whatsapp.js'
import WhatsAppIcon from './WhatsAppIcon.jsx'

export default function Button({ variant = 'primary', className = '', href, children, ...props }) {
  const classes = `button button--${variant} ${className}`
  if (href) return <a href={href} className={classes} {...props}>{children}</a>
  return <button className={classes} {...props}>{children}</button>
}

export function WhatsAppButton({ message, children = copy.chat, ...props }) {
  return (
    <Button href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" {...props}>
      <WhatsAppIcon />
      {children}
    </Button>
  )
}
