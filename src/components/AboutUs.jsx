const company = {
  name: "Paradise Nursery",
  tagline: "Where Green Meets Serenity",
  founded: 2024,
  mission:
    "To bring the calm and beauty of nature into every home with healthy, easy-to-care-for houseplants.",
  vision:
    "A greener world where every home and workplace is filled with thriving plants.",
  values: [
    { title: "Healthy Plants", text: "Every plant is carefully grown and checked before it reaches you." },
    { title: "Sustainable Growing", text: "We use eco-friendly practices and reusable packaging." },
    { title: "Plant Care Support", text: "Simple guidance so beginners and experts can both succeed." },
  ],
  stats: [
    { label: "Plant varieties", value: "50+" },
    { label: "Happy customers", value: "10,000+" },
    { label: "Plant experts", value: "20+" },
  ],
  contact: {
    email: "hello@paradisenursery.example",
    location: "Faisalabad, Pakistan",
  },
};

export default function AboutUs() {
  return (
    <section id="about" className="about">
      <h1>About {company.name}</h1>
      <p className="tagline">{company.tagline}</p>

      <p>
        {company.name} was founded in {company.founded} as an online plant shop
        offering air-purifying, aromatic, and medicinal plants, delivered with
        care instructions so every plant thrives in its new home.
      </p>

      <div className="grid two">
        <article className="card">
          <h2>Our Mission</h2>
          <p>{company.mission}</p>
        </article>
        <article className="card">
          <h2>Our Vision</h2>
          <p>{company.vision}</p>
        </article>
      </div>

      <h2>Our Values</h2>
      <div className="grid three">
        {company.values.map((v) => (
          <article className="card" key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.text}</p>
          </article>
        ))}
      </div>

      <div className="stats">
        {company.stats.map((s) => (
          <div key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>

      <h2>Contact Us</h2>
      <p>
        {company.contact.location} · {" "}
        <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
      </p>
      <a className="btn-primary" href={`mailto:${company.contact.email}`}>
        Get in touch
      </a>
    </section>
  );
}
