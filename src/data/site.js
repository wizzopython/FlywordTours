export const site = {
  name: 'Flyworld Tours & Services',
  title: 'Flyworld Tours & Services | Travel & Support in Armenia',
  description: 'Plan your trip to Armenia with Flyworld Tours & Services. Get help with visa and TRC applications, airport pickup, accommodation, documents and tours.',
  language: 'en',
  offices: [
    {
      country: 'Armenia',
      address: '29 Sebastia Street, Yerevan, Armenia',
      mapsUrl: 'https://www.google.com/maps/search/?api=1&query=40.182950%2C44.460683',
      mapEmbedUrl: 'https://www.google.com/maps?q=40.182950%2C44.460683&z=16&hl=en&output=embed',
      directionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=40.182950%2C44.460683',
      listingUrl: 'https://yandex.com/navi/org/flyworld_tours/171538296227',
    },
    { country: 'India', address: '', mapsUrl: '' }, // TODO: Add the India office address and Google Maps link.
    { country: 'Oman', address: '', mapsUrl: '' }, // TODO: Add the Oman office address and Google Maps link.
  ],
  // Approved WhatsApp number. The WhatsApp buttons use the first entry.
  whatsappContacts: [{ label: 'WhatsApp', number: '+374 95 013370' }],
  // Phone numbers shown as call links in the contact section.
  phones: [
    { label: 'Call India', number: '+91 99839 25027' },
  ],
  officePhone: '+374 77 908199', // Armenia office number. The client wants it in the footer only.
  email: 'flyworldtours73@gmail.com', // Published on the client's Facebook page.
  openingHours: '', // TODO: Add confirmed opening hours.
  domain: '', // TODO: Add the production site origin for canonical and absolute Open Graph URLs.
  logo: '/flyworld-logo.webp', // Round badge from the client's logo file.
  logoText: '/flyworld-wordmark.webp', // "flyworldtours Travel Services" from the client's logo file.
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
    { label: 'Facebook', url: 'https://www.facebook.com/share/1KW9T88BtF/?mibextid=wwXIfr' },
    { label: 'YouTube', url: 'https://www.youtube.com/@flyworldtours73' },
    { label: 'Google', url: 'https://www.google.com/maps/search/?api=1&query=40.182950%2C44.460683' },
    { label: 'Yandex', url: 'https://yandex.com/navi/org/flyworld_tours/171538296227' },
  ],
  favicon: '/flyworld-icon.png',
  shareImage: '/share.jpg',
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
  enquiryApi: '/api/enquiries',
}

export const copy = {
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  mobileActions: 'Quick contact',
  whatsapp: 'WhatsApp',
  chat: 'Chat on WhatsApp',
  whatsappAction: 'Chat with us',
  enquiry: 'Send an enquiry',
  emailLabel: 'Email',
  officeMap: 'Google Maps',
  officeMapTitle: 'Map showing the Flyworld office in Yerevan',
  officeDirections: 'Get directions',
  officeListing: 'Yandex Maps',
  quickServices: 'Popular services',
  whereToFindUs: 'Visit our Armenia office',
  hours: 'Opening hours',
  footerNav: 'Explore',
  officePhone: 'Armenia office',
  socialNav: 'Follow us',
  serviceAction: 'Ask about this service',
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
    description: 'Get help with your visa or TRC application, airport pickup, accommodation and the practical details of arriving in Armenia.',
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
    description: 'Message us on WhatsApp or send the form. Flyworld has offices in Armenia, India and Oman.',
  },
  footerDisclaimer: 'Flyworld Tours & Services provides assistance and guidance. Visa and residence decisions are made by the Armenian authorities, and approval or employment is not guaranteed.',
}

export const navigation = [
  { label: 'Visa & TRC', href: links.visa },
  { label: 'Services', href: links.services },
  { label: 'Tours', href: links.tours },
  { label: 'FAQ', href: links.faq },
  { label: 'Contact', href: links.contact },
]

export const quickServices = [
  { label: 'Visa & TRC', href: links.visa, icon: 'visa' },
  { label: 'Airport pickup', href: links.arrival, icon: 'arrival' },
  { label: 'Accommodation', href: links.stay, icon: 'stay' },
  { label: 'Job assistance', href: links.jobs, icon: 'jobs' },
  { label: 'Documents', href: links.documents, icon: 'documents' },
  { label: 'Tours', href: links.tours, icon: 'tours' },
]

export const formCopy = {
  heading: 'Send an enquiry',
  instruction: 'Flyworld will use these details to respond to your enquiry. Please leave out passport numbers and other sensitive information.',
  submit: 'Submit enquiry',
  pending: 'Submitting…',
  success: 'Your enquiry has been received.',
  unavailable: 'Online enquiries are temporarily unavailable. Please use the contact links on this page.',
  failed: 'We could not confirm that your enquiry was saved. Please check your connection or contact Flyworld directly.',
  invalidLength: 'This entry is too long.',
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
}
