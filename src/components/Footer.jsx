import { site } from '../config/siteConfig.js';

export default function Footer() {
  return (
    <>
    <section className="fb">
      <div>
        <h2>See what’s new at Mamela’s Inn</h2>
        <p>Follow our Facebook page for photos, updates and messages.</p>
      </div>
      <a className="button" href={site.facebook} target="_blank" rel="noreferrer">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 9V7c0-1 .5-1.5 1.5-1.5H17V2h-3c-3 0-4 2-4 4.5V9H7v4h3v9h4v-9h3l.5-4z" /></svg>
        Visit our Facebook page
      </a>
    </section>
    <footer>
      <img className="footer-logo" src="./images/logo-light.png" alt={site.name} width="665" height="295" />
      <div>
        <h3>Contact</h3>
        <p><a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a><br />{site.address}<br />{site.email}</p>
      </div>
      <div>
        <h3>Cancellation policy</h3>
        <p className="measure">{site.cancellation}</p>
      </div>
      <p>© {new Date().getFullYear()} {site.name}</p>
    </footer>
    </>
  );
}
