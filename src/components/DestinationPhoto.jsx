import { MapPin } from 'lucide-react'
import { copy, links } from '../data/site.js'

// The Creative Commons licences require a credit, so each photo label links to the credits page.
export function PhotoCaption({ photo, className }) {
  return (
    <figcaption className={className}>
      <a href={links.photoCredits} title={copy.photoCredits}><MapPin size={15} aria-hidden="true" />{photo.name}</a>
    </figcaption>
  )
}

export function DestinationImage({ photo, sizes, eager = false }) {
  const srcSet = photo.variants.map(({ src, width }) => `${src} ${width}w`).join(', ')
  return (
    <img
      src={photo.src}
      srcSet={srcSet}
      sizes={sizes}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? undefined : 'async'}
    />
  )
}
