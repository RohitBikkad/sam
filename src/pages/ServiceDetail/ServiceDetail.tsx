// Service Detail page – Interactive slot/enquiry request + live workflow
import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MessageCircle, Calendar, ExternalLink, CheckCircle2 } from 'lucide-react';
import { SERVICES } from '../../data/brand';
import { Button, LinkButton, Breadcrumb, EmptyState } from '../../components/UI/UI';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './ServiceDetail.css';

const TIME_SLOTS = ['10:00 AM – 01:00 PM', '01:00 PM – 05:00 PM', '05:00 PM – 08:00 PM'];

export default function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const service = SERVICES.find(s => s.id === serviceId);
  const { user } = useAuth();
  const { showToast } = useToast();

  const [petType, setPetType] = useState<'Dog' | 'Cat'>('Dog');
  const [visitMode, setVisitMode] = useState<'At Home' | 'Partner Salon / Clinic'>('At Home');
  const [slot, setSlot] = useState(TIME_SLOTS[0]);
  const [date, setDate] = useState('');
  const [petName, setPetName] = useState(user?.pets?.[0]?.name ?? '');
  const [phone, setPhone] = useState(user?.phone ?? '');
  const [requestSent, setRequestSent] = useState(false);

  if (!service) {
    return (
      <main id="main-content" className="page-content">
        <div className="container" style={{ paddingTop: 40 }}>
          <EmptyState
            icon="🔍"
            title="Service not found"
            description="This service doesn't exist or may have moved."
            action={<Link to="/services" className="btn btn--primary btn--md">Browse all services</Link>}
          />
        </div>
      </main>
    );
  }

  const isBook = service.workflow === 'book';
  const isDirectory = service.workflow === 'directory';
  const isEnquire = service.workflow === 'enquire';

  const bookingUrls: Record<string, string> = {
    grooming: 'https://mymrsam.com/services-pet-grooming-pet/',
    vaccination: 'https://mymrsam.com/services-vaccine-pet/',
    'vet-consultation': 'https://mymrsam.com/services-veterinarian-pet/',
    'health-checkup': 'https://mymrsam.com/services-health-checkup-pet/',
  };
  const liveUrl = bookingUrls[service.id];

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !phone.trim() || phone.replace(/\D/g, '').length < 10) {
      showToast('Please select a date and enter a valid 10-digit mobile number', 'error');
      return;
    }
    setRequestSent(true);
    showToast('Request submitted! Our team will confirm via SMS/WhatsApp.');
  };

  return (
    <main id="main-content" className="service-detail-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Services', href: '/services' },
          { label: service.title },
        ]} />

        <div className="service-detail__hero">
          <div className="service-detail__hero-icon" aria-hidden="true">{service.icon}</div>
          <div className="service-detail__hero-text">
            <div className="service-detail__eyebrow">
              {service.category === 'doctor' && 'Pet Healthcare'}
              {service.category === 'grooming' && 'Grooming'}
              {service.category === 'directory' && 'Directory Listing'}
              {service.category === 'community' && 'Community'}
            </div>
            <h1 className="service-detail__title">{service.title}</h1>
            <p className="service-detail__desc">{service.description}</p>

            <div className="service-detail__pets">
              <span className="service-detail__pets-label">Available for:</span>
              {service.pets.map(p => (
                <span key={p} className="pet-tag">
                  {p === 'dogs' && '🐕 Dogs'}
                  {p === 'cats' && '🐈 Cats'}
                  {p === 'birds' && '🦜 Birds'}
                  {p === 'fish' && '🐠 Fish'}
                  {p === 'other' && '🐾 Other Pets'}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="service-detail__layout">
          {/* Main content */}
          <div className="service-detail__main">
            <section className="service-section" aria-labelledby="highlights-heading">
              <h2 id="highlights-heading" className="service-section__heading">What's included</h2>
              <ul className="service-highlights-list">
                {service.highlights.map(h => (
                  <li key={h} className="service-highlight-item">
                    <span className="highlight-check" aria-hidden="true">✓</span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>

            <section className="service-section" aria-labelledby="how-heading">
              <h2 id="how-heading" className="service-section__heading">How it works</h2>
              {isBook && (
                <ol className="service-steps">
                  <li className="service-step"><span>1</span> Choose your pet, preferred date, and time slot on the right (or open the live booking form).</li>
                  <li className="service-step"><span>2</span> Our team verifies provider availability and sends an SMS / WhatsApp confirmation.</li>
                  <li className="service-step"><span>3</span> A verified professional arrives at your home or welcomes you at our partner clinic/salon.</li>
                </ol>
              )}
              {isEnquire && (
                <ol className="service-steps">
                  <li className="service-step"><span>1</span> Send your requirement via the request form or WhatsApp.</li>
                  <li className="service-step"><span>2</span> Our team checks local availability and confirms by phone or WhatsApp.</li>
                  <li className="service-step"><span>3</span> Once confirmed, we connect you directly with the specialist.</li>
                </ol>
              )}
              {isDirectory && (
                <ol className="service-steps">
                  <li className="service-step"><span>1</span> Browse verified listings in our directory.</li>
                  <li className="service-step"><span>2</span> Review profiles, ratings, and location.</li>
                  <li className="service-step"><span>3</span> Contact the listing owner directly to arrange the service.</li>
                </ol>
              )}
            </section>

            {isEnquire && (
              <div className="service-workflow-note">
                <span aria-hidden="true">ℹ️</span>
                <p>
                  <strong>Availability is confirmed by our team.</strong> After you enquire, we will reach out via WhatsApp or phone to confirm availability before booking.
                </p>
              </div>
            )}
            {isDirectory && (
              <div className="service-workflow-note">
                <span aria-hidden="true">ℹ️</span>
                <p>
                  <strong>Directory listings.</strong> These are independent providers. Contact the provider directly to confirm availability and pricing.
                </p>
              </div>
            )}
          </div>

          {/* Interactive Booking / Enquiry Sidebar */}
          <aside className="service-detail__cta-sidebar" aria-label="Booking actions">
            <div className="service-cta-card">
              <div className="service-cta-card__title">{service.cta}</div>

              {(isBook || isEnquire) && (
                requestSent ? (
                  <div className="booking-sent-box">
                    <CheckCircle2 size={32} color="#16a34a" />
                    <h3>Enquiry Received</h3>
                    <p>
                      We’ve noted your request for <strong>{petName || petType}</strong> ({visitMode}) on <strong>{date}</strong> ({slot}).
                      Our team will confirm availability via SMS / WhatsApp on <strong>{phone}</strong>.
                    </p>
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => setRequestSent(false)}>
                      Submit another request
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRequestSubmit} className="booking-quick-form" noValidate>
                    <div className="bq-group">
                      <span className="bq-label">Pet</span>
                      <div className="bq-pills">
                        {(['Dog', 'Cat'] as const).map(p => (
                          <button
                            key={p}
                            type="button"
                            className={`bq-pill${petType === p ? ' active' : ''}`}
                            onClick={() => setPetType(p)}
                          >
                            {p}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bq-group">
                      <span className="bq-label">Where</span>
                      <div className="bq-pills">
                        {(['At Home', 'Partner Salon / Clinic'] as const).map(m => (
                          <button
                            key={m}
                            type="button"
                            className={`bq-pill${visitMode === m ? ' active' : ''}`}
                            onClick={() => setVisitMode(m)}
                          >
                            {m}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bq-group">
                      <label htmlFor="bq-date" className="bq-label">Preferred Date *</label>
                      <input
                        id="bq-date"
                        type="date"
                        className="form-input"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                      />
                    </div>

                    <div className="bq-group">
                      <span className="bq-label">Time Slot</span>
                      <div className="bq-slots">
                        {TIME_SLOTS.map(s => (
                          <button
                            key={s}
                            type="button"
                            className={`bq-slot${slot === s ? ' active' : ''}`}
                            onClick={() => setSlot(s)}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="bq-group">
                      <label htmlFor="bq-pet-name" className="bq-label">Pet Name</label>
                      <input
                        id="bq-pet-name"
                        className="form-input"
                        placeholder="e.g. Jonny"
                        value={petName}
                        onChange={e => setPetName(e.target.value)}
                      />
                    </div>

                    <div className="bq-group">
                      <label htmlFor="bq-phone" className="bq-label">Mobile Number (for SMS) *</label>
                      <input
                        id="bq-phone"
                        type="tel"
                        maxLength={10}
                        className="form-input"
                        placeholder="10-digit mobile number"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                      />
                    </div>

                    <Button type="submit" variant="primary" size="lg" fullWidth>
                      <Calendar size={17} aria-hidden="true" /> Request Appointment
                    </Button>
                  </form>
                )
              )}

              {isBook && liveUrl && (
                <a
                  href={liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline btn--md btn--full"
                >
                  Open Live Booking Page <ExternalLink size={14} aria-hidden="true" />
                </a>
              )}

              {isEnquire && (
                <a
                  href={`https://wa.me/919833500959?text=${encodeURIComponent(`Hi MR SAM, I would like to enquire about ${service.title}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--secondary btn--md btn--full"
                >
                  <MessageCircle size={16} aria-hidden="true" /> Enquire on WhatsApp
                </a>
              )}

              {isDirectory && (
                <>
                  <LinkButton to="/services" variant="primary" size="lg" fullWidth>
                    Browse Listings
                  </LinkButton>
                  <p className="service-cta-card__note">
                    Browse verified listings and contact providers directly.
                  </p>
                </>
              )}

              <div className="service-cta-card__divider" />

              <div className="service-cta-support">
                <span className="support-icon" aria-hidden="true">💬</span>
                <div>
                  <div className="support-label">Need help?</div>
                  <Link to="/contact" className="support-link">Contact our support team</Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
