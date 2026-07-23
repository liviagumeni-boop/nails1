export default function Contact() {
  return (
    <section className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow">Visit us</span>
          <h2>We'd love to see you.</h2>
        </div>
      </div>
      <div className="contact-grid">
        <div className="info-card">
          <span className="eyebrow">Address</span>
          <p>123 Blossom Lane, Suite 4</p>
          <p>Open in Maps for directions</p>
        </div>
        <div className="info-card">
          <span className="eyebrow">Hours</span>
          <p>Monday – Saturday, 9:00 – 19:00</p>
          <p>Sunday, by appointment only</p>
        </div>
        <div className="info-card">
          <span className="eyebrow">Get in touch</span>
          <p>hello@bloomandbuff.studio</p>
          <p>+1 (555) 019-2234</p>
        </div>
      </div>
    </section>
  );
}
