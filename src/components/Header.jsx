import { site } from '../config/siteConfig.js';

export default function Header() {
  // Repeated so the scrolling strip has no gap.
  const items = [...site.announcements, ...site.announcements];
  return (
    <>
      <div className="ticker">
        <div>
          {[0, 1].map((half) => (
            <ul key={half} aria-hidden={half === 1}>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>
          ))}
        </div>
      </div>
      <header className="header">
        <nav aria-label="Main">
          {['Rooms', 'Breakfast', 'Amenities', 'Location'].map((n) => (
            <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
          ))}
        </nav>
        <a className="brand" href="#home"><img src="./images/logo.png" alt={site.name} width="665" height="295" /></a>
        <a className="button" href="#book">Book Now</a>
      </header>
    </>
  );
}
