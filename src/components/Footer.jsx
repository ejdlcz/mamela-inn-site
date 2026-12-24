import { site } from '../config/siteConfig.js';

export default function Footer() {
  return (
    <footer>
      <img className="footer-logo" src="./images/logo-light.png" alt={site.name} width="665" height="295" />
      <div>
        <h3>Contact</h3>
        <p><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a><br />{site.address}<br />{site.email}</p>
        <p className="links">{site.social.map(([n, url]) => <a key={n} href={url} target="_blank" rel="noreferrer">{n}</a>)}</p>
      </div>
      <div>
        <h3>Cancellation policy</h3>
        <p className="measure">{site.cancellation}</p>
      </div>
      <p>© {new Date().getFullYear()} {site.name}</p>
    </footer>
  );
}
