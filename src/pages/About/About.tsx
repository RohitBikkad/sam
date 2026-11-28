// About page
import { BRAND, TRUST_SIGNALS } from '../../data/brand';
import { LinkButton, Breadcrumb } from '../../components/UI/UI';
import './About.css';

export default function AboutPage() {
  return (
    <main id="main-content" className="about-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
        <div className="about-hero">
          <div className="about-hero__text">
            <h1 className="about-hero__title">About MR SAM</h1>
            <p className="about-hero__sub">
              MR SAM is an Indian pet-care brand dedicated to making life better for pets and their families.
              We bring together quality pet products and verified services — all in one trusted platform.
            </p>
            <div className="about-hero__actions">
              <LinkButton to="/shop" size="lg">Shop Products</LinkButton>
              <LinkButton to="/services" variant="outline" size="lg">Explore Services</LinkButton>
            </div>
          </div>
          <div className="about-hero__logo">
            <img src={BRAND.logoUrl} alt={BRAND.logoAlt} width={300} height={120} style={{ width: 300, height: 'auto' }} />
          </div>
        </div>

        <div className="about-mission">
          <h2 className="about-section-heading">Our Mission</h2>
          <p className="about-text">
            To make premium pet care accessible to every pet parent in India — whether that means quality nutrition, comfortable accessories, or professional health and grooming services at their doorstep.
          </p>
        </div>

        <div className="about-trust">
          <h2 className="about-section-heading">Why Pet Parents Trust MR SAM</h2>
          <div className="about-trust-grid">
            {TRUST_SIGNALS.map(t => (
              <div key={t.label} className="about-trust-card">
                <div className="about-trust-icon">{t.icon}</div>
                <div className="about-trust-label">{t.label}</div>
                <div className="about-trust-detail">{t.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="about-cta">
          <h2 className="about-cta__title">Ready to explore?</h2>
          <p className="about-cta__sub">Shop for your pet or book a service today.</p>
          <div className="about-cta__actions">
            <LinkButton to="/shop" size="lg">Shop now</LinkButton>
            <LinkButton to="/contact" variant="outline" size="lg">Get in touch</LinkButton>
          </div>
        </div>
      </div>
    </main>
  );
}
