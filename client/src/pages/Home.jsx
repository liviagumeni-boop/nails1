import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero container">
        <div>
          <span className="eyebrow">Nail studio &amp; boutique</span>
          <h1>
            Hands and feet, <em>held</em> to a higher standard.
          </h1>
          <p className="lead">
            Bloom &amp; Buff is a quiet, considered nail studio: clean tools, honest pricing, and
            finishes that grow out beautifully. Manicures, pedicures, and long-lasting
            enhancements — booked in under a minute.
          </p>
          <div className="hero-actions">
            <Link to="/booking" className="btn btn-primary">
              Book an appointment
            </Link>
            <Link to="/services" className="btn btn-ghost">
              See prices
            </Link>
          </div>
          <div className="hero-swatches swatch-strip">
            <span className="swatch" style={{ background: "#b9694f" }} />
            <span className="swatch" style={{ background: "#e9cabb", marginLeft: -14 }} />
            <span className="swatch" style={{ background: "#8a9a7e", marginLeft: -14 }} />
            <span className="swatch" style={{ background: "#c9a876", marginLeft: -14 }} />
            <span className="swatch" style={{ background: "#5c4632", marginLeft: -14 }} />
          </div>
        </div>
        <div className="hero-art">
          <img
            src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=900"
            alt="Close-up of a manicured hand resting on beige linen"
          />
          <div className="hero-badge">
            Open today
            <br />
            9:00 — 19:00
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Why Bloom &amp; Buff</span>
            <h2>Considered, not rushed.</h2>
          </div>
        </div>
        <div className="contact-grid">
          <div className="info-card">
            <span className="eyebrow">01 · Materials</span>
            <p>Hospital-grade sterilized tools, single-use files and buffers for every guest.</p>
          </div>
          <div className="info-card">
            <span className="eyebrow">02 · Formulas</span>
            <p>10-free polishes and breathable gels — nothing that suffocates the natural nail.</p>
          </div>
          <div className="info-card">
            <span className="eyebrow">03 · Booking</span>
            <p>Real-time availability, no phone tag. Pick a slot, get instant confirmation.</p>
          </div>
        </div>
      </section>

      <hr className="divider" />

      <section className="container">
        <div className="section-head">
          <div>
            <span className="eyebrow">Today's hours</span>
            <h2>Find us, visit us.</h2>
          </div>
          <Link to="/contact" className="btn btn-ghost">
            Full details
          </Link>
        </div>
        <div className="contact-grid">
          <div className="info-card">
            <span className="eyebrow">Address</span>
            <p>123 Blossom Lane, Suite 4</p>
            <p>Open in Maps for directions</p>
          </div>
          <div className="info-card">
            <span className="eyebrow">Hours</span>
            <p>Mon – Sat, 9:00 – 19:00</p>
            <p>Sunday, by appointment</p>
          </div>
          <div className="info-card">
            <span className="eyebrow">Contact</span>
            <p>hello@bloomandbuff.studio</p>
            <p>+1 (555) 019-2234</p>
          </div>
        </div>
      </section>
    </>
  );
}
