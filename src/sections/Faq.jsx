import { ChevronDown } from 'lucide-react'
import { faq } from '../data/faq.js'
import { links } from '../data/site.js'

export default function Faq() {
  return (
    <section className="section faq" id={links.faq.slice(1)} tabIndex={-1} aria-labelledby="faq-title">
      <div className="wrap faq-layout">
        <div className="section-intro">
          <h2 id="faq-title">{faq.heading}</h2>
          <p>{faq.description}</p>
        </div>
        <div>
          {faq.questions.map(({ question, answer }) => (
            <details key={question}>
              <summary>{question}<ChevronDown size={20} aria-hidden="true" /></summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
