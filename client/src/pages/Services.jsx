import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../api";

export default function Services() {
  const [grouped, setGrouped] = useState(null);
  const [activeTab, setActiveTab] = useState("All");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getServices()
      .then(setGrouped)
      .catch((e) => setError(e.message));
  }, []);

  if (error) {
    return (
      <div className="container">
        <p className="form-error">Couldn't load services: {error}. Is the API running on port 4000?</p>
      </div>
    );
  }

  if (!grouped) {
    return (
      <div className="container">
        <p style={{ color: "var(--ink-soft)" }}>Loading the menu…</p>
      </div>
    );
  }

  const categories = ["All", ...Object.keys(grouped)];
  const entries =
    activeTab === "All"
      ? Object.entries(grouped)
      : [[activeTab, grouped[activeTab]]];

  return (
    <section className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow">Services &amp; pricing</span>
          <h2>Simple menu, honest prices.</h2>
        </div>
        <Link to="/booking" className="btn btn-primary">
          Book now
        </Link>
      </div>

      <div className="category-tabs">
        {categories.map((c) => (
          <button
            key={c}
            className={`tab ${activeTab === c ? "active" : ""}`}
            onClick={() => setActiveTab(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {entries.map(([category, services]) => (
        <div key={category} style={{ marginBottom: 40 }}>
          <h3 style={{ marginBottom: 16, fontSize: "1.3rem" }}>{category}</h3>
          <div className="service-grid">
            {services.map((s) => (
              <div className="service-card" key={s.id}>
                <div>
                  <div className="name">{s.name}</div>
                  <div className="desc">{s.description}</div>
                </div>
                <div className="meta">
                  <div className="price">${s.price.toFixed(0)}</div>
                  <div className="duration">{s.durationMin} min</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
