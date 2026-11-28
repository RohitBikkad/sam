// Footer component
import { Link } from 'react-router-dom';
import { BRAND, FOOTER_LINKS, SERVICES, PET_CATEGORIES } from '../../data/brand';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          {/* Brand column */}
          <div className="footer__brand-col">
            <Link to="/" aria-label="MR SAM Home" className="footer__logo-link">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.logoAlt}
                width={148}
                height={60}
                style={{ width: 148, height: 'auto' }}
              />
            </Link>
            <p className="footer__tagline">
              Pet Store, Pet Products &amp; Pet Services in India.
              Everything your pet needs, all in one place.
            </p>
            <div className="footer__trust">
              <span className="footer__trust-item">🛡️ Curated with Care</span>
              <span className="footer__trust-item">🔒 Secure Payment</span>
              <span className="footer__trust-item">✅ 100% Satisfaction</span>
            </div>
          </div>

          {/* Shop column */}
          <div className="footer__col">
            <h3 className="footer__heading">Shop by Pet</h3>
            <ul className="footer__links">
              {PET_CATEGORIES.map(c => (
                <li key={c.id}>
                  <Link to={`/shop?pet=${c.id}`}>{c.emoji} {c.label}</Link>
                </li>
              ))}
              <li><Link to="/shop">View All Products</Link></li>
            </ul>
          </div>

          {/* Services column */}
          <div className="footer__col">
            <h3 className="footer__heading">Services</h3>
            <ul className="footer__links">
              {SERVICES.slice(0, 8).map(s => (
                <li key={s.id}>
                  <Link to={s.url}>{s.title}</Link>
                </li>
              ))}
              <li><Link to="/services">All Services</Link></li>
            </ul>
          </div>

          {/* Company + Legal */}
          <div className="footer__col">
            <h3 className="footer__heading">Company</h3>
            <ul className="footer__links">
              {FOOTER_LINKS.company.map(l => (
                <li key={l.href}><Link to={l.href}>{l.label}</Link></li>
              ))}
            </ul>
            <h3 className="footer__heading" style={{ marginTop: 20 }}>Legal</h3>
            <ul className="footer__links">
              {FOOTER_LINKS.legal.map(l => (
                <li key={l.href}><Link to={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">Copyright &copy; {new Date().getFullYear()} MR SAM. All Rights Reserved.</p>
          <p className="footer__credit">Built with ❤️ for pet parents across India</p>
        </div>
      </div>
    </footer>
  );
}

