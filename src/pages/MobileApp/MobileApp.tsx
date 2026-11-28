// Interactive Mobile Phone App Screen Prototype for MR SAM
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  ShoppingBag,
  Calendar,
  ShoppingCart,
  User,
  Search,
  MapPin,
  ChevronRight,
  Plus,
  Minus,
  CheckCircle2,
  Scissors,
  Syringe,
  Stethoscope,
  HeartPulse,
  PawPrint,
  ArrowLeft,
  Bell,
  Smartphone,
} from 'lucide-react';
import { BRAND, PET_CATEGORIES, PRODUCTS, SERVICES } from '../../data/brand';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './MobileApp.css';

type AppTab = 'home' | 'shop' | 'services' | 'cart' | 'account';

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  grooming: <Scissors size={18} />,
  vaccination: <Syringe size={18} />,
  'vet-consultation': <Stethoscope size={18} />,
  'health-checkup': <HeartPulse size={18} />,
};

export default function MobileAppPage() {
  const [tab, setTab] = useState<AppTab>('home');
  const [petFilter, setPetFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [bookingSlot, setBookingSlot] = useState('10:00 AM – 01:00 PM');
  const [bookingDate, setBookingDate] = useState('2026-11-30');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const { items, totalItems, subtotal, addToCart, setQuantity, clearCart } = useCart();
  const { user, signInWithGoogle, signOut, addPet } = useAuth();

  const [newPetName, setNewPetName] = useState('');
  const [showAddPet, setShowAddPet] = useState(false);

  const filteredProducts = PRODUCTS.filter(p => {
    const matchPet = petFilter === 'all' || p.pet === petFilter;
    const matchSearch =
      !search.trim() ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase());
    return matchPet && matchSearch;
  });

  const selectedService = SERVICES.find(s => s.id === selectedServiceId) || null;

  return (
    <main id="main-content" className="mobile-proto-page page-content">
      <div className="container mobile-proto-layout">
        {/* Left info panel on desktop */}
        <aside className="proto-info">
          <div className="proto-badge">
            <Smartphone size={14} /> Mobile App Prototype
          </div>
          <h1 className="proto-title">MR SAM Mobile App Experience</h1>
          <p className="proto-desc">
            Interactive mobile phone screen prototype built with the exact MR SAM brand logo, cyan &amp; orange palette, and real customer journeys.
          </p>

          <div className="proto-jump">
            <span className="proto-jump__label">Jump to screen:</span>
            <div className="proto-jump__pills">
              {(['home', 'shop', 'services', 'cart', 'account'] as AppTab[]).map(t => (
                <button
                  key={t}
                  type="button"
                  className={`proto-jump-btn${tab === t ? ' active' : ''}`}
                  onClick={() => {
                    setSelectedServiceId(null);
                    setTab(t);
                  }}
                >
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          <ul className="proto-features">
            <li>✓ Native-style bottom navigation &amp; compact above-the-fold CTAs</li>
            <li>✓ Live synced cart across web &amp; mobile prototype</li>
            <li>✓ Interactive service slot booking sheet (SMS confirmation)</li>
            <li>✓ Google SSO &amp; My Pets profile management</li>
          </ul>

          <Link to="/" className="btn btn--outline btn--md" style={{ alignSelf: 'flex-start' }}>
            <ArrowLeft size={15} /> Back to Full Website
          </Link>
        </aside>

        {/* Right Phone Device Frame */}
        <section className="phone-stage" aria-label="Mobile app simulator">
          <div className="phone-frame">
            {/* Notch & Status bar */}
            <div className="phone-statusbar">
              <span className="phone-time">9:41</span>
              <div className="phone-notch" aria-hidden="true" />
              <span className="phone-signals">5G · 100%</span>
            </div>

            {/* App Top Bar */}
            <header className="app-header">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.logoAlt}
                className="app-header__logo"
              />
              <div className="app-header__actions">
                <button
                  type="button"
                  className="app-icon-btn"
                  aria-label="Notifications"
                  onClick={() => setTab('services')}
                >
                  <Bell size={18} />
                </button>
                <button
                  type="button"
                  className="app-location-pill"
                  onClick={() => setTab('account')}
                >
                  <MapPin size={12} /> India
                </button>
              </div>
            </header>

            {/* Scrollable Screen Body */}
            <div className="app-screen">
              {/* ── HOME SCREEN ── */}
              {tab === 'home' && (
                <div className="app-view">
                  <div className="app-search-bar" onClick={() => setTab('shop')} role="button" tabIndex={0}>
                    <Search size={15} />
                    <span>Search dog food, toys, grooming…</span>
                  </div>

                  {/* Two primary entry points */}
                  <div className="app-hero-actions">
                    <button type="button" className="app-entry-card app-entry-card--shop" onClick={() => setTab('shop')}>
                      <ShoppingBag size={20} />
                      <div>
                        <strong>Shop Pet Store</strong>
                        <span>Food, toys &amp; gear</span>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                    <button type="button" className="app-entry-card app-entry-card--service" onClick={() => setTab('services')}>
                      <Calendar size={20} />
                      <div>
                        <strong>Book Services</strong>
                        <span>Grooming &amp; Vet care</span>
                      </div>
                      <ChevronRight size={16} />
                    </button>
                  </div>

                  {/* Shop by Pet horizontal strip */}
                  <div className="app-section-head">
                    <h2>Shop by Pet</h2>
                    <button type="button" onClick={() => setTab('shop')}>See all</button>
                  </div>
                  <div className="app-pet-scroll">
                    {PET_CATEGORIES.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        className="app-pet-chip"
                        onClick={() => {
                          setPetFilter(c.id);
                          setTab('shop');
                        }}
                      >
                        <img src={c.image} alt={c.label} />
                        <span>{c.label}</span>
                      </button>
                    ))}
                  </div>

                  {/* Grooming Promo Card */}
                  <div className="app-promo-card">
                    <div>
                      <span className="app-promo-tag">UP TO 20% OFF</span>
                      <h3>Home Pet Grooming</h3>
                      <p>Certified groomers at your doorstep</p>
                    </div>
                    <button
                      type="button"
                      className="app-promo-btn"
                      onClick={() => {
                        setSelectedServiceId('grooming');
                        setBookingSuccess(false);
                        setTab('services');
                      }}
                    >
                      Book
                    </button>
                  </div>

                  {/* Popular Products */}
                  <div className="app-section-head">
                    <h2>Popular Picks</h2>
                    <button type="button" onClick={() => setTab('shop')}>View all</button>
                  </div>
                  <div className="app-product-grid">
                    {PRODUCTS.filter(p => p.inStock).slice(0, 4).map(p => (
                      <div key={p.id} className="app-product-card">
                        <img src={p.image} alt={p.name} />
                        <div className="app-product-card__body">
                          <span className="app-product-brand">{p.brand} · {p.packSize}</span>
                          <h4>{p.name}</h4>
                          <div className="app-product-foot">
                            <strong>₹{p.price}</strong>
                            <button type="button" onClick={() => addToCart(p)}>+ Add</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── SHOP SCREEN ── */}
              {tab === 'shop' && (
                <div className="app-view">
                  <div className="app-search-input-wrap">
                    <Search size={15} />
                    <input
                      type="search"
                      placeholder="Search products or brands…"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                    />
                  </div>

                  <div className="app-filter-pills">
                    <button
                      type="button"
                      className={`app-pill${petFilter === 'all' ? ' active' : ''}`}
                      onClick={() => setPetFilter('all')}
                    >
                      All
                    </button>
                    {PET_CATEGORIES.map(c => (
                      <button
                        key={c.id}
                        type="button"
                        className={`app-pill${petFilter === c.id ? ' active' : ''}`}
                        onClick={() => setPetFilter(c.id)}
                      >
                        {c.label}
                      </button>
                    ))}
                  </div>

                  <div className="app-product-grid">
                    {filteredProducts.map(p => (
                      <div key={p.id} className="app-product-card">
                        <img src={p.image} alt={p.name} />
                        <div className="app-product-card__body">
                          <span className="app-product-brand">{p.brand} · {p.packSize}</span>
                          <h4>{p.name}</h4>
                          <div className="app-product-foot">
                            <strong>₹{p.price}</strong>
                            <button
                              type="button"
                              disabled={!p.inStock}
                              onClick={() => addToCart(p)}
                            >
                              {p.inStock ? '+ Add' : 'Out'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── SERVICES & BOOKING SCREEN ── */}
              {tab === 'services' && (
                <div className="app-view">
                  {selectedService ? (
                    <div className="app-booking-sheet">
                      <button
                        type="button"
                        className="app-back-link"
                        onClick={() => setSelectedServiceId(null)}
                      >
                        <ArrowLeft size={15} /> All Services
                      </button>
                      <div className="app-service-hero">
                        <div className="app-service-icon-lg">
                          {SERVICE_ICONS[selectedService.id] ?? selectedService.icon}
                        </div>
                        <div>
                          <h2>{selectedService.title}</h2>
                          <p>{selectedService.description}</p>
                        </div>
                      </div>

                      {bookingSuccess ? (
                        <div className="app-success-box">
                          <CheckCircle2 size={32} color="#16a34a" />
                          <h3>Request Submitted</h3>
                          <p>
                            Our team will confirm your {selectedService.title} slot for <strong>{bookingDate}</strong> ({bookingSlot}) via SMS / WhatsApp.
                          </p>
                          <button
                            type="button"
                            className="app-primary-btn"
                            onClick={() => {
                              setBookingSuccess(false);
                              setSelectedServiceId(null);
                            }}
                          >
                            Done
                          </button>
                        </div>
                      ) : (
                        <form
                          className="app-booking-form"
                          onSubmit={e => {
                            e.preventDefault();
                            setBookingSuccess(true);
                          }}
                        >
                          <label>
                            <span>Preferred Date</span>
                            <input
                              type="date"
                              value={bookingDate}
                              onChange={e => setBookingDate(e.target.value)}
                            />
                          </label>
                          <label>
                            <span>Time Slot</span>
                            <select value={bookingSlot} onChange={e => setBookingSlot(e.target.value)}>
                              <option>10:00 AM – 01:00 PM</option>
                              <option>01:00 PM – 05:00 PM</option>
                              <option>05:00 PM – 08:00 PM</option>
                            </select>
                          </label>
                          <button type="submit" className="app-primary-btn">
                            Request Appointment (SMS Confirm)
                          </button>
                        </form>
                      )}
                    </div>
                  ) : (
                    <>
                      <h2 className="app-view-title">Pet Services</h2>
                      <p className="app-view-sub">Tap a service to request a slot or enquire</p>
                      <div className="app-service-list">
                        {SERVICES.map(s => (
                          <button
                            key={s.id}
                            type="button"
                            className="app-service-row"
                            onClick={() => {
                              setSelectedServiceId(s.id);
                              setBookingSuccess(false);
                            }}
                          >
                            <div className="app-service-icon">
                              {SERVICE_ICONS[s.id] ?? <span>{s.icon}</span>}
                            </div>
                            <div className="app-service-row__text">
                              <strong>{s.title}</strong>
                              <span>{s.highlights[0]}</span>
                            </div>
                            <ChevronRight size={16} />
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ── CART SCREEN ── */}
              {tab === 'cart' && (
                <div className="app-view">
                  <h2 className="app-view-title">Your Cart ({totalItems})</h2>
                  {orderPlaced ? (
                    <div className="app-success-box">
                      <CheckCircle2 size={36} color="#16a34a" />
                      <h3>Order Confirmed!</h3>
                      <p>Thank you for shopping with MR SAM. Confirmation sent to your email.</p>
                      <button
                        type="button"
                        className="app-primary-btn"
                        onClick={() => {
                          setOrderPlaced(false);
                          setTab('home');
                        }}
                      >
                        Continue Shopping
                      </button>
                    </div>
                  ) : items.length === 0 ? (
                    <div className="app-empty-box">
                      <ShoppingCart size={36} />
                      <p>Your cart is empty</p>
                      <button type="button" className="app-primary-btn" onClick={() => setTab('shop')}>
                        Browse Pet Store
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="app-cart-list">
                        {items.map(({ product, quantity }) => (
                          <div key={product.id} className="app-cart-item">
                            <img src={product.image} alt={product.name} />
                            <div className="app-cart-item__info">
                              <strong>{product.name}</strong>
                              <span>{product.packSize} · ₹{product.price}</span>
                              <div className="app-qty-bar">
                                <button type="button" onClick={() => setQuantity(product.id, quantity - 1)} aria-label="Decrease">
                                  <Minus size={12} />
                                </button>
                                <span>{quantity}</span>
                                <button type="button" onClick={() => setQuantity(product.id, quantity + 1)} aria-label="Increase">
                                  <Plus size={12} />
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                      <div className="app-cart-summary">
                        <div className="app-cart-row">
                          <span>Subtotal</span>
                          <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
                        </div>
                        <div className="app-cart-row">
                          <span>Shipping</span>
                          <strong>{subtotal >= 999 ? 'Free' : '₹99'}</strong>
                        </div>
                        <button
                          type="button"
                          className="app-primary-btn"
                          onClick={() => {
                            clearCart();
                            setOrderPlaced(true);
                          }}
                        >
                          Place Order · ₹{(subtotal + (subtotal >= 999 ? 0 : 99)).toLocaleString('en-IN')}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* ── ACCOUNT & MY PETS SCREEN ── */}
              {tab === 'account' && (
                <div className="app-view">
                  {!user ? (
                    <div className="app-auth-box">
                      <img src={BRAND.logoUrl} alt={BRAND.logoAlt} className="app-auth-logo" />
                      <h2>Sign in to MR SAM</h2>
                      <p>Manage bookings, orders, and your pet profiles</p>
                      <button type="button" className="app-google-btn" onClick={signInWithGoogle}>
                        Continue with Google
                      </button>
                      <Link to="/account" className="app-full-auth-link">
                        Use Email / Vendor Registration →
                      </Link>
                    </div>
                  ) : (
                    <div className="app-profile-view">
                      <div className="app-user-card">
                        <div className="app-avatar">{user.firstName.charAt(0)}</div>
                        <div>
                          <strong>Hi, {user.firstName}</strong>
                          <span>{user.email}</span>
                        </div>
                        <button type="button" className="app-logout-btn" onClick={signOut}>
                          Log out
                        </button>
                      </div>

                      <div className="app-section-head" style={{ marginTop: 14 }}>
                        <h2>My Pets ({user.pets.length})</h2>
                        <button type="button" onClick={() => setShowAddPet(s => !s)}>
                          {showAddPet ? 'Close' : '+ Add Pet'}
                        </button>
                      </div>

                      {showAddPet && (
                        <form
                          className="app-mini-pet-form"
                          onSubmit={e => {
                            e.preventDefault();
                            if (!newPetName.trim()) return;
                            addPet({
                              type: 'Dog',
                              breed: 'Labrador',
                              name: newPetName.trim(),
                              gender: 'Male',
                              dob: '2022-01-01',
                              vaccinated: 'Yes',
                            });
                            setNewPetName('');
                            setShowAddPet(false);
                          }}
                        >
                          <input
                            placeholder="Pet name (e.g. Bruno)"
                            value={newPetName}
                            onChange={e => setNewPetName(e.target.value)}
                          />
                          <button type="submit">Save</button>
                        </form>
                      )}

                      <div className="app-pets-list">
                        {user.pets.map(pet => (
                          <div key={pet.id} className="app-pet-row">
                            <div className="app-pet-icon"><PawPrint size={16} /></div>
                            <div>
                              <strong>{pet.name}</strong>
                              <span>{pet.type} · {pet.breed} · Vaccinated: {pet.vaccinated}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* App Bottom Tab Bar */}
            <nav className="app-tabbar" aria-label="Mobile app tabs">
              <button type="button" className={tab === 'home' ? 'active' : ''} onClick={() => setTab('home')}>
                <Home size={18} /><span>Home</span>
              </button>
              <button type="button" className={tab === 'shop' ? 'active' : ''} onClick={() => setTab('shop')}>
                <ShoppingBag size={18} /><span>Shop</span>
              </button>
              <button type="button" className={tab === 'services' ? 'active' : ''} onClick={() => setTab('services')}>
                <Calendar size={18} /><span>Services</span>
              </button>
              <button type="button" className={tab === 'cart' ? 'active' : ''} onClick={() => setTab('cart')}>
                <span className="app-tab-icon-wrap">
                  <ShoppingCart size={18} />
                  {totalItems > 0 && <span className="app-tab-badge">{totalItems}</span>}
                </span>
                <span>Cart</span>
              </button>
              <button type="button" className={tab === 'account' ? 'active' : ''} onClick={() => setTab('account')}>
                <User size={18} /><span>Account</span>
              </button>
            </nav>

            {/* Home Indicator */}
            <div className="phone-home-indicator" aria-hidden="true" />
          </div>
        </section>
      </div>
    </main>
  );
}

