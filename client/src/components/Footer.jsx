export default function Footer() {
  return (
    <footer>
      <div className="container footer-inner">
        <span>© {new Date().getFullYear()} Bloom &amp; Buff Nail Studio</span>
        <span className="swatch-strip">
          <span className="swatch" style={{ background: "#b9694f" }} />
          <span className="swatch" style={{ background: "#e9cabb", marginLeft: -10 }} />
          <span className="swatch" style={{ background: "#8a9a7e", marginLeft: -10 }} />
          <span className="swatch" style={{ background: "#c9a876", marginLeft: -10 }} />
        </span>
        <span>123 Blossom Lane, Suite 4</span>
      </div>
    </footer>
  );
}
