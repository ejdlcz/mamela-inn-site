export default function BreakfastSection() {
  return (
    <section id="breakfast" className="breakfast band">
      <div>
        <p className="script">Good morning</p>
        <h2>Free breakfast with your stay</h2>
        <p>Start your day with a warm Filipino breakfast of rice, egg and a savory side.</p>
        <a className="button" href="#book">Book your stay</a>
      </div>
      <div className="plates">
        <figure className="photo"><img src="./images/breakfast-1.jpg" alt="Fried egg, rice, grilled sausages and cucumber" loading="lazy" /></figure>
        <figure className="photo"><img src="./images/breakfast-2.jpg" alt="Fried egg, rice, grilled meat and cucumber" loading="lazy" /></figure>
      </div>
    </section>
  );
}
