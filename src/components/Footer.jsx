import { site } from '../config/siteConfig.js';

export default function Footer() {
  return (
    <footer>
      <div>
        <h3>Contact</h3>
        <p>{site.phone}<br />{site.email}</p>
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
