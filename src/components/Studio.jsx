import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

const ornaments = [Burst, Strike, Eclipse]

export default function Studio() {
  return (
    <section className="section" id="estudio">
      <Reveal>
        <ul className="principles">
          {studio.principles.map((item, index) => {
            const Ornament = ornaments[index] || Strike
            return (
              <li key={item.title}>
                <Ornament />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            )
          })}
        </ul>
      </Reveal>

      <div className="split studio-copy">
        <Reveal>
          <h2>Um desenho por vez, em Itatiba.</h2>
          <div className="prose">
            {studio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>
        <Reveal kind="image" className="studio-shot">
          <figure className="frame">
            <img
              src="/photos/tiger.jpg"
              alt="Manga japonesa com tigre, fotografia de referência em domínio público."
              width="819"
              height="1024"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </Reveal>
      </div>
    </section>
  )
}

function Burst() {
  const rays = Array.from({ length: 12 }, (_, index) => {
    const angle = (index * Math.PI) / 6
    return {
      x1: 32 + Math.cos(angle) * 14,
      y1: 32 + Math.sin(angle) * 14,
      x2: 32 + Math.cos(angle) * 26,
      y2: 32 + Math.sin(angle) * 26,
    }
  })
  return (
    <svg className="ornament" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="5" fill="none" stroke="currentColor" strokeWidth="1.25" />
      {rays.map((ray) => (
        <line key={`${ray.x2}-${ray.y2}`} {...ray} stroke="currentColor" strokeWidth="1.25" />
      ))}
    </svg>
  )
}

function Strike() {
  return (
    <svg className="ornament" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="28" cy="34" r="12" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <path d="M34 28 52 12" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

function Eclipse() {
  return (
    <svg className="ornament" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="26" cy="32" r="14" fill="none" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="40" cy="32" r="14" fill="none" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  )
}
