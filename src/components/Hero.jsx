import { site } from '../config/siteConfig.js';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div>
        <h1>{site.headline}</h1>
        <p>{site.tagline}</p>
        <a className="button" href="#book">Book Your Stay</a>
      </div>
      <figure className="photo"><img src={site.heroImage} alt="Mamela's Inn building and courtyard" /></figure>
    </section>
  );
}
