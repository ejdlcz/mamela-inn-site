import { site } from '../config/siteConfig.js';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-card">
        <img src={site.heroImage} alt="Mamela's Inn building and courtyard" />
        <div className="hero-text">
          <p className="script">Welcome to Mamela’s Inn</p>
          <h1>{site.headline}</h1>
          <p>{site.tagline}</p>
          <div className="hero-actions">
            <a className="button" href="#book">Book a stay</a>
            <a className="button outline" href="#rooms">Explore the rooms</a>
          </div>
        </div>
      </div>
    </section>
  );
}
