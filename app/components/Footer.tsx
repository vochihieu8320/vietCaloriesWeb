import { Icon } from "./Icons";

const product = ["Features", "Photo AI", "AI Coach", "Pricing", "Changelog"];
const company = ["About", "Blog", "Careers", "Press kit", "Contact"];
const support = ["Help center", "Community", "Privacy", "Terms", "Accessibility"];
const socials = ["ic-x", "ic-instagram", "ic-tiktok", "ic-youtube"];

export default function Footer() {
  return (
    <footer className="footer-root">
      <div className="container-x">
        <div className="footer-inner">
          <div>
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Icon name="ic-logo" size={16} color="white" />
              </div>
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  letterSpacing: "-.025em",
                }}
              >
                My<span style={{ color: "var(--primary)" }}>Calo</span>
              </span>
            </div>
            <div className="footer-tagline">
              Eat smart, live better. The nutrition app built around real habits.
            </div>
            <div className="footer-social">
              {socials.map((s) => (
                <div key={s} className="footer-social-btn">
                  <Icon name={s} size={14} color="var(--text-secondary)" />
                </div>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h5>Product</h5>
            {product.map((p) => (
              <a key={p} href="#">
                {p}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            {company.map((p) => (
              <a key={p} href="#">
                {p}
              </a>
            ))}
          </div>
          <div className="footer-col">
            <h5>Support</h5>
            {support.map((p) => (
              <a key={p} href="#">
                {p}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copy">© 2025 MyCalo. All rights reserved.</div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
            <a href="#">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
