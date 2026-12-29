export const visa = {
  heading: 'Visa & TRC support',
  description: 'Get help preparing your documents and completing visa and Temporary Residence Card (TRC) applications for Armenia.',
  tickets: [
    { name: '21-Day Visa Assistance', duration: '21', unit: 'Days', description: 'Get help preparing your application for a shorter stay in Armenia.' },
    { name: '120-Day Visa Assistance', duration: '120', unit: 'Days', description: 'Ask about the paperwork and application steps for a longer stay.' },
    { name: 'TRC Assistance', duration: 'TRC', unit: 'Residence', description: 'Get help with the documents and application steps for a Temporary Residence Card in Armenia.' },
  ],
  items: ['Visa Documentation Guidance', 'Visa Application Support'],
}

export const arrival = {
  heading: 'Airport & arrival',
  description: 'Arrange the first steps of your stay before you fly.',
  items: [
    { name: 'Airport Pickup', description: 'Arrange a pickup for when you land.' },
    { name: 'Arrival Assistance', description: 'Ask for help with the practical details of arriving.' },
    { name: 'Local Travel Guidance', description: 'Find out how to get around once you’re here.' },
    { name: 'Initial Settlement Support', description: 'Get guidance as you settle in during your first days.' },
  ],
}

export const stay = {
  heading: 'Hostel & accommodation',
  description: 'Tell us who’s travelling and when, and ask about a place to stay in Armenia.',
  items: ['Male Hostel', 'Female Hostel', 'Couple Accommodation', 'Accommodation Assistance'],
}

export const jobs = {
  heading: 'Job assistance',
  description: 'Flyworld can assist with your job search and interviews. It does not guarantee a job.',
  items: ['Job Opportunity Guidance', 'Candidate Assistance', 'Interview Coordination', 'Employer Communication Support'],
}

export const documents = {
  heading: 'Documentation',
  description: 'Ask for help understanding which documents to prepare and where to take them.',
  items: ['Social Card Assistance', 'Tax ID Assistance', 'Medical Card Assistance', 'Residence Documentation Guidance', 'General Documentation Support'],
}

export const tours = {
  heading: 'Tours & travel',
  description: 'Plan sightseeing and transport in Armenia for yourself, your family or your group.',
  packages: ['Armenia Tour Packages', 'Family Tour Packages', 'Group Tour Packages'],
  items: ['Sightseeing Assistance', 'Travel Planning', 'Transportation Assistance'],
}

export const why = {
  heading: 'Why Flyworld',
  items: [
    { name: 'Professional Assistance', description: 'Get guidance on applications, paperwork and practical next steps.' },
    { name: 'Multiple Travel and Support Services', description: 'Ask about travel, arrival and settlement through one point of contact.' },
    { name: 'Local Assistance in Armenia', description: 'Get help with getting around and settling in after you land.' },
    { name: 'Accommodation Support', description: 'Ask about hostel stays and accommodation for couples.' },
    { name: 'Customer-Focused Service', description: 'Tell us your plans and which parts you’d like help with.' },
  ],
}

export const enquiryServiceGroups = [
  { label: visa.heading, options: [...visa.tickets.map(({ name }) => name), ...visa.items] },
  { label: arrival.heading, options: arrival.items.map(({ name }) => name) },
  { label: stay.heading, options: stay.items },
  { label: jobs.heading, options: jobs.items },
  { label: documents.heading, options: documents.items },
  { label: tours.heading, options: [...tours.packages, ...tours.items] },
]

export const enquiryServices = enquiryServiceGroups.flatMap(({ options }) => options)
