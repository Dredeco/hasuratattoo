import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

export default function Aftercare() {
  return (
    <section className="section below" id="cuidados">
      <div className="section-head">
        <Reveal>
          <h2>O que fazer depois que a agulha para.</h2>
        </Reveal>
        <p className="section-lead">
          Isto é a orientação geral do estúdio. No dia da sessão, o artista confirma o produto e o
          tempo de curativo para a sua pele. Se as duas instruções divergirem, vale a da sessão.
        </p>
      </div>
      <div className="care-layout">
        <ol className="care-list">
          {studio.aftercare.map((item) => (
            <li key={item.when}>
              <h3>{item.when}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ol>
        <aside className="avoid-panel">
          <h3>Melhor evitar</h3>
          <ul>
            {studio.avoid.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  )
}
