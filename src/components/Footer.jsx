import { useState } from "react";
import { Link } from "react-router-dom";
import { icon, img } from "../assets";
import { contact } from "../data";

const quickLinks = [
  ["Home", "/"],
  ["About Us", "/about"],
  ["Our Portfolio", "/work"],
  ["Process", "/process"],
  ["Contact Us", "/contact"],
];

const solutions = [
  ["Web Development", "/services/web-design"],
  ["UI/UX Design", "/services/web-design"],
  ["Mobile Application", "/services/mobile-apps"],
  ["Brand Design", "/services/brand-design"],
  ["Digital Marketing", "/services/digital-marketing"],
];

const socials = [
  ["Facebook", icon.social.facebook, "https://www.facebook.com/profile.php?id=61578223235776"],
  ["Instagram", icon.social.instagram, "https://www.instagram.com/cybixlab?cnvx=cXg0c2xlYnMwa2cw"],
  ["WhatsApp", icon.social.whatsapp, `https://wa.me/1${contact.whatsapp.replace(/\D/g, "")}`],
  ["LinkedIn", icon.social.linkedin, "https://www.linkedin.com/in/cybix-lab-89392042b/"],
];

export default function Footer() {
  const [sent, setSent] = useState(false);

  return (
    <footer className="footer">
      <div className="footer__top">
        <Link to="/"><img src={icon.logo} alt="Cybix Lab" /></Link>
        <Link to="/contact" className="footer__talk" aria-label="Let's Talk">
          <img src={img.letsTalk} alt="" />
        </Link>
      </div>
      <div className="footer__cta">
        <h2>Work Together</h2>
        <Link to="/contact" className="footer__go" aria-label="Start a collaboration">
          <img src={img.footerGo} alt="" />
        </Link>
      </div>
      <div className="footer__dir">
        <div className="footer__col footer__contact">
          <h3>Contact Us</h3>
          <div className="footer__lines">
            <a href={`mailto:${contact.email}`}><img src={icon.mail} alt="" />{contact.email}</a>
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}><img src={icon.phone} alt="" />{contact.phone}</a>
          </div>
          <div className="footer__social">
            {socials.map(([label, src, href]) => (
              <a key={label} href={href} aria-label={label} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
                <img src={src} alt="" />
              </a>
            ))}
          </div>
        </div>
        <div className="footer__col footer__links footer__links--site">
          <h3>Quick Link</h3>
          <ul>{quickLinks.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}</ul>
        </div>
        <div className="footer__col footer__links footer__links--sol">
          <h3>Our Solutions</h3>
          <ul>{solutions.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}</ul>
        </div>
        <div className="footer__col footer__news">
          <span>NEWSLETTER</span>
          <h3>Get the latest inspiration &amp; insights</h3>
          <form className="footer__form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input type="email" required placeholder={sent ? "Thanks — you're on the list" : "Enter your email"} aria-label="Email address" />
            <button type="submit" aria-label="Subscribe"><img src={img.subscribeBtn} alt="" /></button>
          </form>
        </div>
      </div>
      <div className="footer__legal">
        <p>© 2026 Cybix Lab. 5900 Balcones Drive STE 100, Austin, TX</p>
        <nav>
          <Link to="/privacy">Terms &amp; Condition</Link>
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/contact">Contact us</Link>
        </nav>
      </div>
    </footer>
  );
}
