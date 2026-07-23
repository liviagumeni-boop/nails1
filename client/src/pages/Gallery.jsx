import { useEffect, useState } from "react";
import { api } from "../api";

export default function Gallery() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .getGallery()
      .then(setItems)
      .catch((e) => setError(e.message));
  }, []);

  return (
    <section className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow">Look book</span>
          <h2>Recent sets from our chairs.</h2>
        </div>
      </div>

      {error && <p className="form-error">Couldn't load the gallery: {error}</p>}
      {!items && !error && <p style={{ color: "var(--ink-soft)" }}>Loading looks…</p>}

      <div className="gallery-grid">
        {items?.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img src={item.imageUrl} alt={item.name} />
            <div className="info">
              <span className="tag">{item.tag}</span>
              <div className="name">{item.name}</div>
              <div className="desc">{item.description}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
