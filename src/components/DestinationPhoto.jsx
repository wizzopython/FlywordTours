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
