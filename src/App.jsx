import Header from './components/Header.jsx'
import WhatsAppBar from './components/WhatsAppBar.jsx'
import { copy, links } from './data/site.js'
import Hero from './sections/Hero.jsx'
import Visa from './sections/Visa.jsx'
import Arrival from './sections/Arrival.jsx'
import Stay from './sections/Stay.jsx'
import Jobs from './sections/Jobs.jsx'
import Documents from './sections/Documents.jsx'
import Tours from './sections/Tours.jsx'
import Why from './sections/Why.jsx'
import Partners from './sections/Partners.jsx'
import Faq from './sections/Faq.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'

export default function App() {
  return (
    <div id="top">
      <a className="skip-link" href={links.content}>{copy.skip}</a>
      <Header />
      <main id={links.content.slice(1)} tabIndex={-1}>
        <Hero />
        <Visa />
        <div id={links.services.slice(1)} tabIndex={-1}>
          <Arrival />
          <Stay />
          <div className="section support"><div className="wrap support-layout"><Jobs /><Documents /></div></div>
        </div>
        <Tours />
        <Why />
        <Partners />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppBar />
    </div>
  )
}
