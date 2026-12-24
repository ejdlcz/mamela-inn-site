import { site } from '../config/siteConfig.js';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <h1>{site.headline}</h1>
        <p>{site.tagline}</p>
        <a className="button" href="#book">Book Your Stay</a>
      </div>
      <div className="window" role="img" aria-label="Photo of Mamela's Inn"
        style={site.heroImage ? { backgroundImage: `url(${site.heroImage})` } : undefined} />
    </section>
  );
}
