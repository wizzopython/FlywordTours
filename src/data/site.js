export const site = {
  name: 'Flyworld Tours & Services',
  wordmark: 'Flyworld',
  wordmarkSuffix: 'Tours & Services',
  title: 'Flyworld Tours & Services | Travel & Support in Armenia',
  description: 'Plan your trip to Armenia with Flyworld Tours & Services. Get help with visa applications, airport pickup, accommodation, documents and tours.',
  language: 'en',
  offices: [
    { country: 'Armenia', address: '', mapsUrl: '' }, // TODO: Add the Armenia office address and Google Maps link.
    { country: 'India', address: '', mapsUrl: '' }, // TODO: Add the India office address and Google Maps link.
    { country: 'Oman', address: '', mapsUrl: '' }, // TODO: Add the Oman office address and Google Maps link.
  ],
  // Numbers supplied in the client’s Instagram post and not yet confirmed.
  phones: [
    { id: 'armenia-office', label: 'Armenia office', number: '+374 77908199' },
    { id: 'armenia-contact', label: 'Armenia contact', number: '+374 95 013370' },
    { id: 'india-contact', label: 'India contact', number: '+91 99839 25027' },
  ],
  whatsappNumber: '+91 99839 25027', // TODO: Confirm which number receives WhatsApp enquiries.
  quickCallOffice: 'india-contact',
  email: '', // TODO: Add the client email address.
  openingHours: '', // TODO: Add confirmed opening hours.
  domain: '', // TODO: Add the production site origin for canonical and absolute Open Graph URLs.
  logo: '/flyworld-logo.webp', // Instagram profile artwork. TODO: Replace with the client's original file when supplied.
  clientPhotos: {
    maleHostel: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add an approved photo of the male hostel.
    femaleHostel: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add an approved photo of the female hostel.
    coupleAccommodation: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add an approved photo of the couple accommodation.
    office: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add a photo of Flyworld's office for Why Flyworld.
    team: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add an approved Flyworld team photo.
    airportPickup: { src: '', alt: '', width: 0, height: 0 }, // TODO: Add an approved photo of Flyworld's airport pickup.
  },
  socials: [
    { label: 'Instagram', url: 'https://www.instagram.com/flyworldtours73' },
    { label: 'Facebook', url: 'https://www.facebook.com/share/1BgWB1thVs' },
  ],
  favicon: '/flyworld-icon.png',
  shareImage: '/share.png',
  shareImageAlt: 'Flyworld Tours & Services — Travel and support in Armenia',
}

export const links = {
  home: '#top',
  content: '#main-content',
  visa: '#visa',
  services: '#services',
  arrival: '#arrival',
  stay: '#stay',
  jobs: '#jobs',
  documents: '#documents',
  tours: '#tours',
  why: '#why',
  partners: '#partners',
  faq: '#faq',
  contact: '#contact',
  photoCredits: '/photo-credits.html',
  whatsapp: 'https://wa.me/',
}

export const copy = {
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  mobileActions: 'Quick contact',
  whatsapp: 'WhatsApp',
  chat: 'Chat on WhatsApp',
  call: 'Call',
  offices: 'Our offices',
  officeMap: 'Google Maps',
  officeMapLabel: (country) => `Google Maps — ${country} office`,
  phoneHeading: 'Call us',
  hours: 'Opening hours',
  footerNav: 'Explore',
  socialNav: 'Follow us',
  serviceAction: 'Ask on WhatsApp',
  photoCredits: 'Photo credits',
  photoEdits: 'Photographs resized for the web.',
  backToFlyworld: 'Back to Flyworld',
  genericMessage: 'Hello Flyworld, I’d like to ask about travel and support in Armenia.',
  serviceMessage: (service) => `Hello Flyworld, I’d like to ask about ${service}.`,
  hero: {
    routeLabel: 'Route to Armenia',
    origins: 'India / Oman',
    destination: 'Yerevan, Armenia',
    heading: 'Your travel & support partner in Armenia',
    accent: 'in Armenia',
    description: 'Get help with your visa application, airport pickup, accommodation and the practical details of arriving in Armenia.',
    services: 'See our services',
  },
  partners: {
    heading: 'For travel agents',
    description: 'Planning Armenia travel for your clients? Talk to us about visa application support, arrivals, accommodation and tours.',
    action: 'Discuss a partnership',
    message: 'Hello Flyworld, I’m a travel agent and I’d like to discuss support for clients travelling to Armenia.',
  },
  contact: {
    heading: 'Tell us what you need',
    description: 'Share your plans and the kind of help you’re looking for.',
  },
  footerDisclaimer: 'Flyworld Tours & Services provides assistance and guidance. Visa and residence decisions are made by the Armenian authorities, and approval or employment is not guaranteed.',
}

export const navigation = [
  { label: 'Visa', href: links.visa },
  { label: 'Services', href: links.services },
  { label: 'Tours', href: links.tours },
  { label: 'FAQ', href: links.faq },
  { label: 'Contact', href: links.contact },
]

export const formCopy = {
  instruction: 'WhatsApp will open with your enquiry ready to review. Press Send there to contact us.',
  submit: 'Continue to WhatsApp',
  name: 'Name',
  namePlaceholder: 'Your name',
  phone: 'Phone number',
  phonePlaceholder: '+ country code and number',
  service: 'Service',
  servicePlaceholder: 'Choose a service',
  travelDate: 'Travel date (optional)',
  message: 'Message (optional)',
  messagePlaceholder: 'Tell us a little about your plans',
  invalidName: 'Enter your name.',
  invalidPhone: 'Enter a phone number with 7 to 15 digits.',
  invalidService: 'Choose a service.',
  invalidDate: 'Enter a valid travel date.',
  greeting: 'Hello Flyworld, I’d like to make an enquiry.',
  travelDateLabel: 'Travel date',
  messageLabel: 'Message',
}
