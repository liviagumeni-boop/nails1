import { useEffect, useMemo, useState } from "react";
import { api } from "../api";

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

export default function Booking() {
  const [servicesGrouped, setServicesGrouped] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceName: "",
    date: todayISO(),
    time: "",
    notes: "",
  });
  const [availability, setAvailability] = useState(null);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState(null);

  useEffect(() => {
    api.getServices().then(setServicesGrouped).catch((e) => setError(e.message));
  }, []);

  useEffect(() => {
    if (!form.date) return;
    api
      .getAvailability(form.date)
      .then(setAvailability)
      .catch((e) => setError(e.message));
  }, [form.date]);

  const flatServices = useMemo(() => {
    if (!servicesGrouped) return [];
    return Object.values(servicesGrouped).flat();
  }, [servicesGrouped]);

  const selectedService = flatServices.find((s) => s.name === form.serviceName);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.phone || !form.serviceName || !form.date || !form.time) {
      setError("Please fill in every field and pick a time slot.");
      return;
    }

    setSubmitting(true);
    try {
      const booking = await api.createBooking(form);
      setConfirmed(booking);
    } catch (err) {
      setError(err.message);
      // refresh slots in case someone else just took it
      api.getAvailability(form.date).then(setAvailability).catch(() => {});
    } finally {
      setSubmitting(false);
    }
  }

  if (confirmed) {
    return (
      <section className="container">
        <div className="confirm-box">
          <div className="swatch-strip">
            <span className="swatch" style={{ background: "#b9694f", width: 30, height: 30 }} />
            <span className="swatch" style={{ background: "#e9cabb", width: 30, height: 30, marginLeft: -16 }} />
            <span className="swatch" style={{ background: "#8a9a7e", width: 30, height: 30, marginLeft: -16 }} />
          </div>
          <span className="eyebrow">Request received</span>
          <h2 style={{ marginTop: 10 }}>See you soon, {confirmed.name.split(" ")[0]}.</h2>
          <p style={{ color: "var(--ink-soft)", marginTop: 14 }}>
            {confirmed.serviceName} on {confirmed.date} at {confirmed.time}. A confirmation has
            been noted — we'll reach out at {confirmed.phone} or {confirmed.email} if anything
            needs adjusting.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 28 }} onClick={() => window.location.reload()}>
            Book another slot
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="container">
      <div className="section-head">
        <div>
          <span className="eyebrow">Book an appointment</span>
          <h2>Pick a service, then a time.</h2>
        </div>
      </div>

      {error && <p className="form-error">{error}</p>}

      <form onSubmit={handleSubmit} className="booking-wrap">
        <div>
          <div className="field">
            <label htmlFor="serviceName">Service</label>
            <select
              id="serviceName"
              value={form.serviceName}
              onChange={(e) => update("serviceName", e.target.value)}
            >
              <option value="">Select a service…</option>
              {Object.entries(servicesGrouped || {}).map(([category, services]) => (
                <optgroup label={category} key={category}>
                  {services.map((s) => (
                    <option key={s.id} value={s.name}>
                      {s.name} — ${s.price.toFixed(0)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor="date">Date</label>
            <input
              id="date"
              type="date"
              min={todayISO()}
              value={form.date}
              onChange={(e) => update("date", e.target.value)}
            />
          </div>

          <div className="field">
            <label>Time</label>
            <div className="slot-grid">
              {(availability?.allSlots || []).map((slot) => {
                const isTaken = availability?.taken?.includes(slot);
                return (
                  <button
                    type="button"
                    key={slot}
                    disabled={isTaken}
                    className={`slot ${form.time === slot ? "selected" : ""} ${isTaken ? "taken" : ""}`}
                    onClick={() => update("time", slot)}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="field-row">
            <div className="field">
              <label htmlFor="name">Full name</label>
              <input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone</label>
              <input id="phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
            </div>
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>

          <div className="field">
            <label htmlFor="notes">Notes (optional)</label>
            <textarea
              id="notes"
              placeholder="Nail shape, colour idea, allergies…"
              value={form.notes}
              onChange={(e) => update("notes", e.target.value)}
            />
          </div>

          <button className="btn btn-primary" type="submit" disabled={submitting}>
            {submitting ? "Booking…" : "Confirm booking"}
          </button>
        </div>

        <aside className="summary-card">
          <span className="eyebrow">Your appointment</span>
          <div className="summary-row">
            <span>Service</span>
            <span>{selectedService ? selectedService.name : "—"}</span>
          </div>
          <div className="summary-row">
            <span>Duration</span>
            <span>{selectedService ? `${selectedService.durationMin} min` : "—"}</span>
          </div>
          <div className="summary-row">
            <span>Date</span>
            <span>{form.date || "—"}</span>
          </div>
          <div className="summary-row">
            <span>Time</span>
            <span>{form.time || "—"}</span>
          </div>
          <div className="summary-row">
            <span>Price</span>
            <span>{selectedService ? `$${selectedService.price.toFixed(0)}` : "—"}</span>
          </div>
        </aside>
      </form>
    </section>
  );
}
