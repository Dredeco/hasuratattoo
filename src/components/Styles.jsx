import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

const frames = [
  {
    src: '/photos/legs.jpg',
    alt: 'Pernas com tatuagem tradicional colorida. Fotografia de referência em domínio público.',
    width: 819,
    height: 1024,
  },
  {
    src: '/photos/legs-wide.jpg',
    alt: 'Pernas e braço tatuados, fotografia de referência em domínio público.',
    width: 1024,
    height: 683,
  },
  {
    src: '/photos/leg2.jpg',
    alt: 'Detalhe de tatuagem tradicional na perna. Fotografia de referência em domínio público.',
    width: 819,
    height: 1023,
  },
]

export default function Styles() {
  return (
    <section className="below" id="estilos">
      <Reveal kind="image" className="bleed">
        <img
          src="/photos/back-upper.jpg"
          alt="Costas com tatuagem japonesa tradicional. Fotografia de referência em domínio público."
          width="960"
          height="833"
          decoding="async"
        />
      </Reveal>
      <div className="section section-tight">
        <div className="section-head">
          <Reveal>
            <h2>A linguagem é uma coisa. O tema é outra.</h2>
          </Reveal>
          <p className="section-lead">
            Estilo é como a tatuagem é feita: realismo, linha, sombra, cor. Tema é o que ela mostra.
            Os dois entram juntos no pedido, para o desenho caber em você.
          </p>
          <p className="photo-note">
            As fotos são referências em domínio público. O desenho do projeto é feito no estúdio.
          </p>
        </div>
        <ul className="masonry">
          {frames.map((frame, index) => (
            <li key={frame.src}>
              <Reveal kind="image" delay={[0, 60, 120][index]}>
                <figure className="frame">
                  <img
                    src={frame.src}
                    alt={frame.alt}
                    width={frame.width}
                    height={frame.height}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              </Reveal>
            </li>
          ))}
        </ul>
        <ul className="style-list">
          {studio.styles.map((style) => (
            <li key={style.name}>
              <h3>{style.name}</h3>
              <p>{style.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
