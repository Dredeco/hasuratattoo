import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

export default function Artist() {
  const { artist } = studio
  return (
    <section className="section below" id="artista">
      <div className="split artist">
        <div>
          <Reveal>
            <h2>{artist.name}</h2>
          </Reveal>
          <p className="artist-role">{artist.role}</p>
        </div>
        <div>
          <p className="prose-narrow">{artist.bio}</p>
          <p className="artist-styles">{artist.styles}</p>
          <dl className="fact-list">
            <div>
              <dt>Cidade</dt>
              <dd>{studio.city}</dd>
            </div>
            <div>
              <dt>No estúdio desde</dt>
              <dd className="tabular">{studio.founded}</dd>
            </div>
            <div>
              <dt>Contato</dt>
              <dd>
                <a href={`mailto:${studio.email}`}>{studio.email}</a>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  )
}
