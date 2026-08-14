import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <p>
          <span className="mono">{profile.brand}</span> &middot; cybersecurity
          portfolio &middot; built with React &amp; Vite &middot; &copy; 2026
        </p>
        <p style={{ marginTop: 6 }}>
          "A failure to obtain evidence is never evidence of maliciousness."
        </p>
      </div>
    </footer>
  );
}
