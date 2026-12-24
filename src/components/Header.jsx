import { site } from '../config/siteConfig.js';

export default function Header() {
  return (
    <header className="header">
      <a className="brand" href="#home">{site.name}</a>
      <nav aria-label="Main">
        {['Home', 'Rooms', 'Amenities', 'Location'].map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
        ))}
      </nav>
      <a className="button book" href="#book">Book Now</a>
    </header>
  );
}
