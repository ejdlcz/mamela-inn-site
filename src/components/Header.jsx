import { useEffect, useRef, useState } from 'react';
import { site } from '../config/siteConfig.js';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const ref = useRef(null);
  // Menu links stop exactly under the header, whatever its height on this screen.
  useEffect(() => {
    const save = () => document.documentElement.style.setProperty('--header-h', `${Math.floor(ref.current.getBoundingClientRect().height) - 1}px`);
    save();
    window.addEventListener('resize', save);
    const observer = window.ResizeObserver && new ResizeObserver(save);
    observer?.observe(ref.current);
    return () => { window.removeEventListener('resize', save); observer?.disconnect(); };
  }, []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header ref={ref} className={scrolled ? 'header scrolled' : 'header'}>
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
