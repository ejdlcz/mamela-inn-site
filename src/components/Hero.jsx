import { site } from '../config/siteConfig.js';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <img className="hero-photo" src={site.heroImage} alt="Mamela's Inn building and courtyard" />
      <div className="hero-text">
        <h1>{site.headline}</h1>
        <p>{site.tagline}</p>
        <div className="hero-actions">
          <a className="button" href="#book">Book Your Stay</a>
          <a className="text-link" href="#rooms">View rooms</a>
        </div>
      </div>
    </section>
  );
}
