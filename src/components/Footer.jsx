import Mark from './Mark.jsx'
import { studio } from '../data/studio.js'

export default function Footer() {
  return (
    <footer className="site-footer below">
      <div className="footer-inner">
        <div className="footer-top">
          <a className="wordmark" href="#topo">
            <Mark />
            <span>{studio.name}</span>
          </a>
          <p>
            Tatuagem autoral em {studio.city}, desde {studio.founded}.
          </p>
        </div>
        <nav aria-label="Rodapé">
          {studio.nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <p className="footer-note">
          Orientações de cuidado não substituem o que o artista passar no dia da sessão. Atendimento
          a partir de 18 anos.
        </p>
      </div>
      <p className="footer-mast" aria-hidden="true">
        {studio.name}
      </p>
    </footer>
  )
}
