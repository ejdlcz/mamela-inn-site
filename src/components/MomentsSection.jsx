export default function MomentsSection() {
  const comforts = ['Coffee and water for slow mornings', 'Free breakfast with your stay', 'The Celebes Sea within walking distance'];
  return (
    <section className="moments">
      <div className="moments-text">
        <p className="script">A good stay makes a good day</p>
        <h2>Relax your mind, recharge your heart</h2>
        <ul>{comforts.map((c) => <li key={c}>{c}</li>)}</ul>
        <a className="button" href="#book">Plan your stay</a>
      </div>
      <div className="moments-photos">
        <figure className="arch">
          <div className="photo"><img src="./images/balcony-night.jpg" alt="Balcony lit with string lights at night" loading="lazy" /></div>
          <figcaption>Evenings on the balcony</figcaption>
        </figure>
        <figure className="inset">
          <div className="photo"><img src="./images/about-coffee.jpg" alt="Kettle, cups and coffee on a wooden table" loading="lazy" /></div>
        </figure>
      </div>
    </section>
  );
}
