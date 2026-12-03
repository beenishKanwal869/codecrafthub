const company = {
  name: "CodeCraftHub",
  tagline: "Your Learning Management Platform",
  founded: 2024,
  mission:
    "To make high-quality tech education accessible, practical, and engaging for learners everywhere.",
  vision:
    "A world where anyone can learn to build software and grow a career in technology.",
  values: [
    { title: "Learner First", text: "Every feature starts with what helps students succeed." },
    { title: "Practical Skills", text: "Hands-on labs and real projects, not just theory." },
    { title: "Open Community", text: "Learning is better when we share and support each other." },
  ],
  stats: [
    { label: "Courses", value: "50+" },
    { label: "Learners", value: "10,000+" },
    { label: "Instructors", value: "40+" },
  ],
  contact: {
    email: "support@codecrafthub.example",
    location: "Faisalabad, Pakistan",
  },
};

export default function AboutUs() {
  return (
    <section id="about" className="about">
      <h1>About {company.name}</h1>
      <p className="tagline">{company.tagline}</p>

      <p>
        {company.name} was founded in {company.founded} as a learning management
        platform where students, instructors, and teams can learn, teach, and
        track progress in one place.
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
        {company.contact.location} ·{" "}
        <a href={`mailto:${company.contact.email}`}>{company.contact.email}</a>
      </p>
      <a className="btn-primary" href={`mailto:${company.contact.email}`}>
        Get in touch
      </a>
    </section>
  );
}
