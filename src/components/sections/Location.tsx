import {
  cityState,
  instagramHref,
  mapsHref,
  site,
  streetWithNumber,
  telHref,
} from '../../data/site'
import { LocationsMap } from '../map/LocationsMap'

export function Location() {
  return (
    <section id="localizacao" className="location-section">
      <div className="location-copy">
        <p className="eyebrow">Da nossa cozinha até sua mesa</p>
        <h2>
          Perto o bastante
          <br />
          <em>para chegar quente.</em>
        </h2>
        <div className="location-facts">
          <div className="address">
            <span>01 / Endereço</span>
            <p>
              {streetWithNumber()}
              <br />
              Bairro {site.address.neighborhood} · {cityState(' — ')}
              <br />
              {site.address.zip}
            </p>
          </div>
          <div className="address">
            <span>02 / Horário</span>
            <p>
              {site.hours.weekdays}
              <br />
              {site.hours.saturday}
              <br />
              {site.hours.sunday}
            </p>
          </div>
          <div className="address">
            <span>03 / Pedidos</span>
            <p>
              WhatsApp {site.phone.display}
              <br />
              CNPJ {site.cnpj}
            </p>
          </div>
        </div>
        <div className="location-links">
          <a
            className="button button--primary"
            href={mapsHref()}
            target="_blank"
            rel="noreferrer"
          >
            Como chegar <b>↗</b>
          </a>
          <a href={telHref()}>{site.phone.display}</a>
          <a href={instagramHref()} target="_blank" rel="noreferrer">
            {site.instagram.handle}
          </a>
        </div>
      </div>

      <LocationsMap />
    </section>
  )
}
