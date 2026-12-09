import { studio } from '../data/studio.js'
import Reveal from './Reveal.jsx'

const addressLine = `${studio.address.street}, ${studio.address.neighborhood}`

export default function Visit() {
  return (
    <section className="section below" id="visita">
      <Reveal className="section-head">
        <h2>O estúdio fica em {studio.address.neighborhood}.</h2>
      </Reveal>
      <div className="visit-layout">
        <div>
          <p className="address">{addressLine}</p>
          <p className="address-cep tabular">
            {studio.address.city}/{studio.address.state}, CEP {studio.address.postalCode}
          </p>
          <a className="text-link" href={studio.mapsUrl} target="_blank" rel="noreferrer">
            Abrir o mapa
          </a>
          <table className="hours">
            <caption>Horário de atendimento</caption>
            <tbody>
              {studio.hours.map((row) => (
                <tr key={row.day}>
                  <th scope="row">{row.day}</th>
                  <td className="tabular">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <ul className="contact-lines">
            <li>
              <a href={`https://wa.me/${studio.whatsapp}`} target="_blank" rel="noreferrer">
                WhatsApp {studio.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${studio.email}`}>{studio.email}</a>
            </li>
          </ul>
        </div>
        <div className="map-frame">
          <iframe
            title={`Mapa da ${studio.name} em ${studio.address.city}`}
            src={studio.mapsEmbed}
            width="600"
            height="460"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
