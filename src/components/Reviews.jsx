import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

export default function Reviews() {
  return (
    <section className="band below" id="relatos" aria-labelledby="relatos-title">
      <div className="band-inner">
        <Reveal>
          <h2 id="relatos-title">Relatos de clientes.</h2>
          <ul className="review-list">
            {studio.reviews.map((review) => (
              <li key={review.name}>
                <blockquote>
                  <p>{review.text}</p>
                </blockquote>
                <p className="review-name">{review.name}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
