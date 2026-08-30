import { cityState, instagramHref, site, telHref } from '../../data/site'

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wordmark" aria-label={site.name}>
        <span>{site.wordmark.lead}</span>
        <em>{site.wordmark.accent}</em>
      </div>
      <div className="footer__meta">
        <p>
          {site.address.neighborhood} · {cityState()}
        </p>
        <a href={telHref()}>{site.phone.display}</a>
        <a href={instagramHref()} target="_blank" rel="noreferrer">
          {site.instagram.handle}
        </a>
      </div>
      <div className="footer__bottom">
        <p>
          © {new Date().getFullYear()} {site.name}. Todos os direitos reservados.
        </p>
        <p>CNPJ {site.cnpj} · Feito com amor e tempero de família.</p>
        <a href="#inicio">Voltar ao topo ↑</a>
      </div>
    </footer>
  )
}
