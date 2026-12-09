import { studio } from '../data/studio.js'

export default function Hero() {
  return (
    <section className="hero" id="topo">
      <h1 className="hero-name">
        <span className="rise">
          <span>{studio.name}</span>
        </span>
      </h1>
      <figure className="hero-arch">
        <img
          src="/photos/portrait.jpg"
          alt="Retrato de referência de uma pessoa tatuada. A foto é de domínio público e não é de um cliente do estúdio."
          width="500"
          height="820"
          fetchPriority="high"
          decoding="async"
        />
      </figure>
      <div className="hero-foot">
        <p className="hero-line">{studio.tagline}</p>
        <div className="hero-actions">
          <a className="btn btn-primary" href="#projeto">
            Solicitar projeto
          </a>
          <a className="btn btn-ghost" href="#estilos">
            Ver estilos
          </a>
        </div>
        <div className="hero-facts">
          <p>Itatiba, desde {studio.founded}</p>
          <p className="tabular">Segunda a sexta, 10h–18h</p>
        </div>
      </div>
    </section>
  )
}
