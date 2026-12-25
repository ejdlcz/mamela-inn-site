import { useState } from 'react';
import { site } from '../config/siteConfig.js';
import { todayISO, addDays } from '../utils/dateHelpers.js';

export default function Hero({ onSearch }) {
  const [stay, setStay] = useState({ checkIn: '', checkOut: '', guestsCount: 1 });
  const set = (key) => (e) => setStay({ ...stay, [key]: e.target.value });
  const submit = (e) => { e.preventDefault(); onSearch({ ...stay }); };

  return (
    <section id="home" className="hero">
      <img className="hero-photo" src={site.heroImage} alt="Mamela's Inn building and courtyard" />
      <div className="hero-text">
        <h1>{site.headline}</h1>
        <p>{site.tagline}</p>
      </div>
      <form className="quickbar" onSubmit={submit}>
        <label>Check-in<input type="date" required min={todayISO()} value={stay.checkIn} onChange={set('checkIn')} /></label>
        <label>Check-out<input type="date" required min={addDays(stay.checkIn || todayISO(), 1)} value={stay.checkOut} onChange={set('checkOut')} /></label>
        <label>Guests<input type="number" required min="1" max="10" value={stay.guestsCount} onChange={set('guestsCount')} /></label>
        <button className="button">See rooms</button>
      </form>
    </section>
  );
}
