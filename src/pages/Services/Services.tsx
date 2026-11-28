// Services listing page – interactive search, category tabs & FAQ accordion
import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, ChevronDown } from 'lucide-react';
import { SERVICES, type Service } from '../../data/brand';
import { Breadcrumb, EmptyState } from '../../components/UI/UI';
import './Services.css';

const CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'doctor', label: 'Healthcare' },
  { id: 'grooming', label: 'Grooming' },
  { id: 'directory', label: 'Directory' },
  { id: 'community', label: 'Community' },
];

const SERVICE_FAQS = [
  {
    q: 'How are MR SAM service appointments confirmed?',
    a: 'After you submit an appointment request or booking form, our team verifies provider availability and sends confirmation via SMS or WhatsApp.',
  },
  {
    q: 'Can I book pet grooming or vet consultations at home?',
    a: 'Yes! Both at-home visits and certified partner salon/clinic visits are supported depending on your city and selected service.',
  },
  {
    q: 'How do directory services like Pet Boarding or Adoption work?',
    a: 'Directory listings let you browse verified local providers or pet profiles and contact them directly to arrange timing and pricing.',
  },
  {
    q: 'How can I register as a service vendor on MR SAM?',
    a: 'Visit our Vendor Registration page to submit your store details, KYC documents, and service categories. Approval takes 24 business hours.',
  },
];

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const filtered = useMemo(() => {
    let list = activeCategory === 'all' ? SERVICES : SERVICES.filter(s => s.category === activeCategory);
    if (query.trim()) {
      const q = query.toLowerCase();
      list = list.filter(
        s => s.title.toLowerCase().includes(q) || s.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, query]);

  return (
    <main id="main-content" className="services-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />

        <div className="services-hero">
          <h1 className="services-hero__title">Pet Services</h1>
          <p className="services-hero__sub">
            Grooming, healthcare, boarding, training, and more — all curated and verified by MR SAM.
          </p>
        </div>

        {/* Category tabs + live search */}
        <div className="services-toolbar">
          <div className="services-tabs" role="tablist" aria-label="Service categories">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                role="tab"
                aria-selected={activeCategory === c.id}
                className={`services-tab${activeCategory === c.id ? ' services-tab--active' : ''}`}
                onClick={() => setActiveCategory(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="services-search-box">
            <Search size={16} aria-hidden="true" />
            <label htmlFor="services-search" className="sr-only">Search services</label>
            <input
              id="services-search"
              type="search"
              placeholder="Search grooming, vet, boarding…"
              value={query}
              onChange={e => setQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Services grid */}
        {filtered.length === 0 ? (
          <EmptyState
            icon="🔍"
            title="No matching services"
            description="Try a different keyword or switch back to All Services."
            action={
              <button className="btn btn--primary btn--sm" onClick={() => { setQuery(''); setActiveCategory('all'); }}>
                Reset filters
              </button>
            }
          />
        ) : (
          <div className="services-list-grid" role="tabpanel">
            {filtered.map(service => (
              <ServiceListCard key={service.id} service={service} />
            ))}
          </div>
        )}

        {/* Interactive FAQ Accordion */}
        <section className="services-faq" aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="services-faq__title">Frequently Asked Questions</h2>
          <div className="faq-list">
            {SERVICE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className={`faq-item${isOpen ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                  >
                    <span>{item.q}</span>
                    <ChevronDown size={18} className="faq-chevron" aria-hidden="true" />
                  </button>
                  {isOpen && <div className="faq-answer">{item.a}</div>}
                </div>
              );
            })}
          </div>
        </section>

        {/* Community note */}
        <div className="services-community-note">
          <div className="community-note__icon">🩸</div>
          <div>
            <h3 className="community-note__title">Also available via directory</h3>
            <p className="community-note__desc">
              Blood Donor listings, Pet Old Age Home, and E-Doctor consultations are available through our community directory.
            </p>
            <div className="community-note__links">
              <Link to="/services/blood-donor">Blood Donor →</Link>
              <Link to="/services/old-age-home">Pet Old Age Home →</Link>
              <Link to="/services/edoctor">E-Doctor →</Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function ServiceListCard({ service }: { service: Service }) {
  const workflowLabel = {
    book: '📅 Book online',
    enquire: '💬 Enquire to confirm',
    directory: '📋 Browse listings',
  }[service.workflow];

  return (
    <Link to={service.url} className="service-list-card">
      <div className="service-list-card__icon" aria-hidden="true">{service.icon}</div>
      <div className="service-list-card__body">
        <h2 className="service-list-card__title">{service.title}</h2>
        <p className="service-list-card__desc">{service.description}</p>
        <div className="service-list-card__meta">
          <span className="service-list-card__workflow">{workflowLabel}</span>
          <span className="service-list-card__pets">
            {service.pets.includes('dogs') && '🐕 '}
            {service.pets.includes('cats') && '🐈 '}
            {service.pets.includes('birds') && '🦜 '}
            {service.pets.length === 5 && 'All pets'}
          </span>
        </div>
      </div>
      <div className="service-list-card__cta">{service.cta} →</div>
    </Link>
  );
}
