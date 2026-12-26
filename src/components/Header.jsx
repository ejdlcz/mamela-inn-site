import { useEffect, useState } from 'react';
import { site } from '../config/siteConfig.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={scrolled ? 'header scrolled' : 'header'}>
      <a className="brand" href="#home"><img src={scrolled ? './images/logo.png' : './images/logo-light.png'} alt={site.name} width="665" height="295" /></a>
      <nav aria-label="Main">
        {['Home', 'Rooms', 'Breakfast', 'Amenities', 'Location'].map((n) => (
          <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>
        ))}
      </nav>
      <a className="button" href="#book">Book Now</a>
    </header>
  );
}
