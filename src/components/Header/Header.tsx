// Header – desktop and mobile navigation with live search & cart drawer
import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search, Menu, X, ChevronDown, User } from 'lucide-react';
import { BRAND, PET_CATEGORIES, PRODUCTS, SERVICES } from '../../data/brand';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import CartDrawer from '../CartDrawer/CartDrawer';
import './Header.css';

const NAV_SHOP = PET_CATEGORIES.map(c => ({
  label: c.label,
  emoji: c.emoji,
  href: `/shop?pet=${c.id}`,
}));

const NAV_SERVICES_DOCTOR = SERVICES.filter(s => s.category === 'doctor');
const NAV_SERVICES_GROOMING = SERVICES.filter(s => s.category === 'grooming');
const NAV_SERVICES_DIR = SERVICES.filter(s => s.category === 'directory');
const NAV_SERVICES_COMMUNITY = SERVICES.filter(s => s.category === 'community');

export default function Header() {
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [shopOpen, setShopOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setShopOpen(false);
    setServicesOpen(false);
    setAccountOpen(false);
    setSearchFocused(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const searchMatches = searchQuery.trim().length >= 2
    ? PRODUCTS.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 5)
    : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setSearchFocused(false);
      setMobileOpen(false);
    }
  };

  return (
    <>
      <header className={`header${scrolled ? ' header--scrolled' : ''}`} role="banner">
        <a href="#main-content" className="skip-link">Skip to main content</a>

        {/* Top bar */}
        <div className="header__topbar">
          <div className="container header__topbar-inner">
            <span>Get up to 20% OFF Grooming Services</span>
            <Link to="/services/grooming" className="header__topbar-cta">Book Now</Link>
          </div>
        </div>

        {/* Main header row */}
        <div className="header__main">
          <div className="container header__main-inner">
            {/* Logo */}
            <Link to="/" className="header__logo" aria-label="MR SAM Home">
              <img
                src={BRAND.logoUrl}
                alt={BRAND.logoAlt}
                width={124}
                height={50}
                style={{ width: 124, height: 'auto' }}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="header__nav" aria-label="Main navigation">
              <ul className="header__nav-list" role="list">
                <li
                  className="header__nav-item header__nav-item--dropdown"
                  onMouseEnter={() => setShopOpen(true)}
                  onMouseLeave={() => setShopOpen(false)}
                >
                  <button
                    className="header__nav-btn"
                    aria-expanded={shopOpen}
                    aria-haspopup="true"
                    onClick={() => navigate('/shop')}
                  >
                    Shop <ChevronDown size={14} aria-hidden="true" />
                  </button>
                  {shopOpen && (
                    <div className="header__dropdown header__dropdown--shop" role="menu">
                      <div className="header__dropdown-heading">Shop by Pet</div>
                      <ul className="header__dropdown-list">
                        {NAV_SHOP.map(item => (
                          <li key={item.href}>
                            <Link to={item.href} className="header__dropdown-link" role="menuitem">
                              <span>{item.emoji}</span> {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="header__dropdown-heading" style={{ marginTop: 14 }}>Shop by Brand</div>
                      <div className="header__dropdown-brands">
                        {['Pedigree', 'Drools', 'Royal Canin', 'Henlo', 'Acana', 'Farmina'].map(b => (
                          <Link key={b} to={`/shop?brand=${encodeURIComponent(b)}`} className="header__brand-pill">{b}</Link>
                        ))}
                      </div>
                      <Link to="/shop" className="header__dropdown-all">View all products →</Link>
                    </div>
                  )}
                </li>

                <li
                  className="header__nav-item header__nav-item--dropdown"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    className="header__nav-btn"
                    aria-expanded={servicesOpen}
                    aria-haspopup="true"
                    onClick={() => navigate('/services')}
                  >
                    Services <ChevronDown size={14} aria-hidden="true" />
                  </button>
                  {servicesOpen && (
                    <div className="header__dropdown header__dropdown--services" role="menu">
                      <div className="header__services-cols">
                        <div>
                          <div className="header__dropdown-heading">Pet Doctor & Grooming</div>
                          <ul className="header__dropdown-list">
                            {[...NAV_SERVICES_DOCTOR, ...NAV_SERVICES_GROOMING].map(s => (
                              <li key={s.id}>
                                <Link to={s.url} className="header__dropdown-link" role="menuitem">
                                  <span>{s.icon}</span> {s.shortTitle}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="header__dropdown-heading">Pet Services</div>
                          <ul className="header__dropdown-list">
                            {NAV_SERVICES_DIR.map(s => (
                              <li key={s.id}>
                                <Link to={s.url} className="header__dropdown-link" role="menuitem">
                                  <span>{s.icon}</span> {s.shortTitle}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <div className="header__dropdown-heading">Community</div>
                          <ul className="header__dropdown-list">
                            {NAV_SERVICES_COMMUNITY.map(s => (
                              <li key={s.id}>
                                <Link to={s.url} className="header__dropdown-link" role="menuitem">
                                  <span>{s.icon}</span> {s.shortTitle}
                                </Link>
                              </li>
                            ))}
                          </ul>
                          <Link to="/services" className="header__dropdown-all">All services →</Link>
                        </div>
                      </div>
                    </div>
                  )}
                </li>

                <li className="header__nav-item">
                  <Link to="/about" className="header__nav-link">About</Link>
                </li>
                <li className="header__nav-item">
                  <Link to="/contact" className="header__nav-link">Contact</Link>
                </li>
              </ul>
            </nav>

            {/* Search + actions */}
            <div className="header__actions">
              <div className="header__search-wrap" ref={searchWrapRef}>
                <form onSubmit={handleSearch} className="header__search" role="search">
                  <label htmlFor="header-search" className="sr-only">Search products</label>
                  <input
                    id="header-search"
                    type="search"
                    placeholder="Search dog food, toys…"
                    value={searchQuery}
                    onFocus={() => setSearchFocused(true)}
                    onChange={e => {
                      setSearchQuery(e.target.value);
                      setSearchFocused(true);
                    }}
                    className="header__search-input"
                    aria-label="Search products"
                    autoComplete="off"
                  />
                  <button type="submit" className="header__search-btn" aria-label="Submit search">
                    <Search size={16} />
                  </button>
                </form>

                {searchFocused && searchMatches.length > 0 && (
                  <div className="header__search-results" role="listbox" aria-label="Search suggestions">
                    {searchMatches.map(p => (
                      <Link
                        key={p.id}
                        to={`/product/${p.id}`}
                        className="search-result-item"
                        onClick={() => {
                          setSearchFocused(false);
                          setSearchQuery('');
                        }}
                      >
                        <img src={p.image} alt="" className="search-result-item__img" />
                        <div className="search-result-item__text">
                          <span className="search-result-item__name">{p.name}</span>
                          <span className="search-result-item__meta">{p.brand} · {p.packSize}</span>
                        </div>
                        <span className="search-result-item__price">₹{p.price.toLocaleString('en-IN')}</span>
                      </Link>
                    ))}
                    <button
                      type="button"
                      className="search-result-all"
                      onClick={() => {
                        navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
                        setSearchFocused(false);
                        setSearchQuery('');
                      }}
                    >
                      See all results for "{searchQuery.trim()}" →
                    </button>
                  </div>
                )}
              </div>

              {user ? (
                <div
                  className="header__account-wrap"
                  onMouseEnter={() => setAccountOpen(true)}
                  onMouseLeave={() => setAccountOpen(false)}
                >
                  <Link to="/account" className="header__account-btn" aria-label="My account">
                    <User size={18} />
                    <span className="header__account-label">Hi, {user.firstName}</span>
                    <ChevronDown size={13} aria-hidden="true" />
                  </Link>
                  {accountOpen && (
                    <div className="header__account-dropdown" role="menu">
                      <Link to="/account?tab=dashboard" role="menuitem">Dashboard</Link>
                      <Link to="/account?tab=addresses" role="menuitem">Addresses</Link>
                      <Link to="/account?tab=details" role="menuitem">Account details</Link>
                      <Link to="/account?tab=bookings" role="menuitem">Bookings</Link>
                      <Link to="/account?tab=pet-info" role="menuitem">Pet info</Link>
                      <Link to="/account?tab=mating" role="menuitem">Mating</Link>
                      <Link to="/account?tab=adoption" role="menuitem">Adoption</Link>
                      <button type="button" className="header__account-logout" onClick={() => { signOut(); setAccountOpen(false); }}>
                        Log out
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <Link to="/account" className="header__account-btn" aria-label="Sign in or account">
                  <User size={18} />
                  <span className="header__account-label">Sign In</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="header__icon-btn header__cart-btn"
                aria-label={`Open cart, ${totalItems} item${totalItems !== 1 ? 's' : ''}`}
              >
                <ShoppingCart size={20} />
                {totalItems > 0 && (
                  <span className="header__cart-badge" aria-hidden="true">{totalItems}</span>
                )}
              </button>

              <button
                className="header__mobile-toggle"
                onClick={() => setMobileOpen(o => !o)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile nav panel */}
        {mobileOpen && (
          <div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
          >
            <div className="mobile-menu__search">
              <form onSubmit={handleSearch} role="search">
                <label htmlFor="mobile-search" className="sr-only">Search products</label>
                <input
                  id="mobile-search"
                  type="search"
                  placeholder="Search pet food, toys, services…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="mobile-menu__search-input"
                  autoFocus
                />
              </form>
            </div>

            <div className="mobile-menu__quick">
              <Link to="/shop" className="mobile-quick-btn">Shop Products</Link>
              <Link to="/services" className="mobile-quick-btn mobile-quick-btn--alt">Explore Services</Link>
            </div>

            <div className="mobile-menu__divider" />

            <div className="mobile-menu__section">
              <div className="mobile-menu__heading">Shop by Pet</div>
              <div className="mobile-pet-grid">
                {PET_CATEGORIES.map(c => (
                  <Link key={c.id} to={`/shop?pet=${c.id}`} className="mobile-pet-chip">
                    <span>{c.emoji}</span> {c.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="mobile-menu__divider" />

            <div className="mobile-menu__section">
              <div className="mobile-menu__heading">Services</div>
              {SERVICES.slice(0, 8).map(s => (
                <Link key={s.id} to={s.url} className="mobile-menu__link">
                  <span>{s.icon}</span> {s.title}
                </Link>
              ))}
              <Link to="/services" className="mobile-menu__link mobile-menu__link--more">
                View all services →
              </Link>
            </div>

            <div className="mobile-menu__divider" />

            <div className="mobile-menu__section">
              <Link to="/about" className="mobile-menu__link">About MR SAM</Link>
              <Link to="/contact" className="mobile-menu__link">Contact Us</Link>
              <Link to="/account" className="mobile-menu__link">My Account</Link>
              <Link to="/cart" className="mobile-menu__link">View Cart ({totalItems})</Link>
            </div>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
