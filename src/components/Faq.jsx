import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

export default function Faq() {
  return (
    <section className="section below" id="perguntas" aria-labelledby="faq-title">
      <Reveal className="section-head">
        <h2 id="faq-title">Antes de chamar no WhatsApp.</h2>
      </Reveal>
      <div className="faq-list">
        {studio.faq.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <div className="answer">
              <p>{item.a}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}
