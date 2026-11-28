// Home page – Modern Editorial UI/UX for MR SAM
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  ShoppingBag,
  Scissors,
  Syringe,
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  Lock,
  Headphones,
  Award,
  Check,
} from 'lucide-react';
import { PET_CATEGORIES, SERVICES, PRODUCTS, BRANDS } from '../../data/brand';
import { LinkButton, ProductCard, SectionHeading } from '../../components/UI/UI';
import './Home.css';

const HERO_SERVICES = SERVICES.slice(0, 4);

const PRODUCT_TABS = [
  { id: 'all', label: 'All Picks' },
  { id: 'dogs', label: 'For Dogs' },
  { id: 'cats', label: 'For Cats' },
  { id: 'food-drink', label: 'Food & Drink' },
  { id: 'gear', label: 'Toys & Gear' },
];

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  grooming: <Scissors size={20} strokeWidth={2} />,
  vaccination: <Syringe size={20} strokeWidth={2} />,
  'vet-consultation': <Stethoscope size={20} strokeWidth={2} />,
  'health-checkup': <HeartPulse size={20} strokeWidth={2} />,
};

const TRUST_ITEMS = [
  { icon: <ShieldCheck size={22} />, label: 'Curated with Care', detail: 'Backed by certified vets' },
  { icon: <Lock size={22} />, label: 'Secure Payments', detail: 'UPI, cards & COD supported' },
  { icon: <Headphones size={22} />, label: 'Customer Support', detail: 'Dedicated help 24×7' },
  { icon: <Award size={22} />, label: 'Quality Assured', detail: '100% genuine pet brands' },
];

export default function HomePage() {
  const [productTab, setProductTab] = useState('all');

  const visibleProducts = useMemo(() => {
    const inStock = PRODUCTS.filter(p => p.inStock);
    if (productTab === 'dogs') return inStock.filter(p => p.pet === 'dogs').slice(0, 8);
    if (productTab === 'cats') return inStock.filter(p => p.pet === 'cats').slice(0, 8);
    if (productTab === 'food-drink') return inStock.filter(p => p.category === 'food-drink').slice(0, 8);
    if (productTab === 'gear') return inStock.filter(p => p.category !== 'food-drink').slice(0, 8);
    return inStock.slice(0, 8);
  }, [productTab]);

  return (
    <main id="main-content" className="home-page">

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero" aria-label="Welcome to MR SAM">
        <div className="container">
          <div className="hero__content">
            <div className="hero__text">
              <div className="hero__eyebrow">India’s Pet Store &amp; Care Platform</div>
              <h1 className="hero__title">
                Thoughtful care for <span className="hero__title-accent">every pet</span> you love.
              </h1>
              <p className="hero__sub">
                Shop genuine food, toys, and daily essentials — or book certified grooming, vaccination, and vet consultations at home or in-clinic.
              </p>
              <div className="hero__ctas">
                <LinkButton to="/shop" size="lg">
                  <ShoppingBag size={18} aria-hidden="true" /> Shop for your pet
                </LinkButton>
                <LinkButton to="/services" variant="outline" size="lg">
                  <Calendar size={18} aria-hidden="true" /> Explore services
                </LinkButton>
              </div>
              <div className="hero__meta-strip">
                <span><Check size={14} aria-hidden="true" /> Genuine brands</span>
                <span><Check size={14} aria-hidden="true" /> Home &amp; clinic care</span>
                <span><Check size={14} aria-hidden="true" /> Pan-India delivery</span>
              </div>
            </div>

            <div className="hero__media" aria-hidden="true">
              <div className="hero__photo-main">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=900&q=80"
                  alt=""
                  loading="eager"
                />
              </div>
              <div className="hero__floating-card">
                <div className="floating-card__icon">
                  <Scissors size={18} />
                </div>
                <div className="floating-card__body">
                  <div className="floating-card__title">Grooming at Home</div>
                  <div className="floating-card__sub">Up to 20% off first booking</div>
                </div>
                <Link to="/services/grooming" className="floating-card__cta" tabIndex={-1}>
                  Book →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Shop by Pet ─────────────────────────────────────── */}
      <section className="section pet-section" aria-labelledby="shop-pet-heading">
        <div className="container">
          <SectionHeading
            title="Shop by Pet"
            subtitle="Choose your companion to explore tailored nutrition and gear"
            cta={<Link to="/shop" className="see-all-link">All products <ArrowRight size={15} /></Link>}
          />
          <div className="pet-grid">
            {PET_CATEGORIES.map(cat => (
              <Link
                key={cat.id}
                to={`/shop?pet=${cat.id}`}
                className="pet-card"
                aria-label={`Shop for ${cat.label}`}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="pet-card__image"
                  loading="lazy"
                  decoding="async"
                />
                <div className="pet-card__scrim" aria-hidden="true" />
                <div className="pet-card__label">
                  <span>{cat.label}</span>
                  <span className="pet-card__arrow" aria-hidden="true">
                    <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Services strip ───────────────────────────────────── */}
      <section className="section services-strip" aria-labelledby="services-heading">
        <div className="container">
          <SectionHeading
            title="Pet Services"
            subtitle="Book professional care or connect with verified local specialists"
            cta={<Link to="/services" className="see-all-link">All 10+ services <ArrowRight size={15} /></Link>}
          />
          <div className="services-grid">
            {HERO_SERVICES.map(service => (
              <Link key={service.id} to={service.url} className="service-card">
                <div className="service-card__top">
                  <div className="service-card__icon" aria-hidden="true">
                    {SERVICE_ICONS[service.id] ?? <Stethoscope size={20} />}
                  </div>
                  <span className="service-card__tag">
                    {service.workflow === 'book' ? 'Book online' : 'Verified'}
                  </span>
                </div>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__desc">{service.description}</p>
                <span className="service-card__cta">
                  {service.cta} <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="service-directory-bar">
            <span className="service-directory-bar__label">Explore directory &amp; community:</span>
            <div className="service-chips" role="list" aria-label="More services">
              {SERVICES.slice(4).map(s => (
                <Link key={s.id} to={s.url} className="service-chip" role="listitem">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Featured Products ────────────────────────────────── */}
      <section className="section" aria-labelledby="featured-heading">
        <div className="container">
          <SectionHeading
            title="Popular Products"
            subtitle="Top nutrition, toys, and everyday care picks"
            cta={<Link to="/shop" className="see-all-link">Shop catalogue <ArrowRight size={15} /></Link>}
          />
          <div className="home-product-tabs" role="tablist" aria-label="Filter popular products">
            {PRODUCT_TABS.map(tab => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={productTab === tab.id}
                className={`home-product-tab${productTab === tab.id ? ' active' : ''}`}
                onClick={() => setProductTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div className="products-grid">
            {visibleProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* ── Grooming banner ─────────────────────────────────── */}
      <section className="section-tight">
        <div className="container">
          <div className="grooming-banner" aria-label="Pet grooming promotion">
            <div className="grooming-banner__text">
              <div className="grooming-banner__eyebrow">Grooming Services · Up to 20% Off</div>
              <h2 className="grooming-banner__title">Spa-grade grooming, at home or in-salon</h2>
              <p className="grooming-banner__desc">
                Trained animal-handling specialists using hygienic, pet-safe equipment for dogs and cats of every breed and coat type.
              </p>
              <ul className="grooming-banner__list">
                <li><Check size={15} /> Certified partner salons &amp; doorstep visits</li>
                <li><Check size={15} /> Hygienic, sanitized tools for every session</li>
                <li><Check size={15} /> Tailored packages for dogs and cats</li>
              </ul>
              <div className="grooming-banner__ctas">
                <Link to="/services/grooming" className="banner-btn banner-btn--solid">
                  Book Grooming
                </Link>
                <Link to="/services" className="banner-btn banner-btn--outline">
                  View All Services
                </Link>
              </div>
            </div>
            <div className="grooming-banner__photo">
              <img
                src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=800&q=80"
                alt="Dog receiving gentle grooming care"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Brands ───────────────────────────────────────────── */}
      <section className="brands-section" aria-label="Brands we carry">
        <div className="container">
          <p className="brands-eyebrow">Trusted Brands We Carry</p>
          <div className="brands-row">
            {BRANDS.map(b => (
              <Link key={b} to={`/shop?brand=${encodeURIComponent(b)}`} className="brand-logo-pill" aria-label={`Shop ${b}`}>
                {b}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust signals ────────────────────────────────────── */}
      <section className="trust-section" aria-label="Why choose MR SAM">
        <div className="container">
          <div className="trust-grid">
            {TRUST_ITEMS.map(t => (
              <div key={t.label} className="trust-item">
                <div className="trust-item__icon" aria-hidden="true">{t.icon}</div>
                <div>
                  <div className="trust-item__label">{t.label}</div>
                  <div className="trust-item__detail">{t.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
