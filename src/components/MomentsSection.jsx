export default function MomentsSection() {
  const shots = [
    ['balcony-night', 'Balcony lit with string lights at night', 'Evenings on the balcony'],
  ];
  return (
    <section className="moments">
      <p className="script">A good stay makes a good day</p>
      <h2>Relax your mind, recharge your heart</h2>
      <div>
        {shots.map(([file, alt, caption]) => (
          <figure key={file}>
            <div className="photo"><img src={`./images/${file}.jpg`} alt={alt} loading="lazy" /></div>
            <figcaption>{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
