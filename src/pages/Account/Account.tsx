// Account, Sign-In (with Google SSO), Registration & Customer Dashboard
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  LayoutDashboard,
  MapPin,
  User,
  Calendar,
  Package,
  PawPrint,
  Heart,
  LogOut,
  Plus,
  Pencil,
  Trash2,
  X,
  Store,
  CheckCircle2,
} from 'lucide-react';
import { Button, Breadcrumb } from '../../components/UI/UI';
import { BRAND } from '../../data/brand';
import { useAuth, type AddressData, type PetProfile } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import './Account.css';

type AccountTab =
  | 'dashboard'
  | 'addresses'
  | 'details'
  | 'bookings'
  | 'orders'
  | 'pet-info'
  | 'mating'
  | 'adoption';

const INDIAN_STATES = [
  'Andhra Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Delhi', 'Goa', 'Gujarat',
  'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh',
  'Maharashtra', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Telangana',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

const BREEDS_BY_TYPE: Record<PetProfile['type'], string[]> = {
  Dog: ['Labrador', 'Golden Retriever', 'German Shepherd', 'Shih Tzu', 'Beagle', 'Pug', 'Indie / Mixed', 'Other'],
  Cat: ['Persian', 'Siamese', 'Maine Coon', 'Bengal', 'Indian Domestic', 'Other'],
  Bird: ['Budgerigar', 'Cockatiel', 'Lovebird', 'Macaw', 'Other'],
  Fish: ['Goldfish', 'Betta', 'Guppy', 'Koi', 'Other'],
  Other: ['Rabbit', 'Hamster', 'Turtle', 'Other'],
};

// Prototype sample data
const SAMPLE_ORDERS = [
  { id: 'ORD-20261120-001', date: 'Nov 20, 2026', status: 'Delivered', total: 1098, items: 2 },
  { id: 'ORD-20261110-002', date: 'Nov 10, 2026', status: 'Shipped', total: 2299, items: 1 },
];

const SAMPLE_BOOKINGS = [
  {
    id: 'BK-4021',
    service: 'Pet Grooming – Home Visit',
    pet: 'Jonny (Labrador)',
    date: 'Nov 30, 2026 · 11:00 AM',
    status: 'SMS Confirmed',
  },
  {
    id: 'BK-3988',
    service: 'Pet Vaccination',
    pet: 'Jonny (Labrador)',
    date: 'Oct 15, 2026 · 04:30 PM',
    status: 'Completed',
  },
];

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

export default function AccountPage({ defaultMode = 'signin' }: { defaultMode?: 'signin' | 'signup' }) {
  const [params, setParams] = useSearchParams();
  const activeTab = (params.get('tab') as AccountTab) || 'dashboard';
  const { user, signInWithEmail, signInWithGoogle, registerCustomer, signOut, updateProfile, saveAddress, addPet, updatePet, deletePet } = useAuth();
  const { showToast } = useToast();

  // Auth screen state
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>(defaultMode);
  const [signInForm, setSignInForm] = useState({ email: '', password: '', remember: true });
  const [signInError, setSignInError] = useState('');

  // Customer registration state
  const [regForm, setRegForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '' });
  const [regError, setRegError] = useState('');
  const [regSuccess, setRegSuccess] = useState(false);

  // Address editing state
  const [editingAddr, setEditingAddr] = useState<'billing' | 'shipping' | null>(null);
  const [addrForm, setAddrForm] = useState<AddressData>({
    firstName: '', lastName: '', company: '', street1: '', street2: '',
    city: '', state: '', pincode: '', phone: '', email: '',
  });

  // Profile details editing
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
  });

  // Pet modal state
  const [petModalOpen, setPetModalOpen] = useState(false);
  const [editingPet, setEditingPet] = useState<PetProfile | null>(null);
  const [petForm, setPetForm] = useState<Omit<PetProfile, 'id'>>({
    type: 'Dog', breed: 'Labrador', name: '', gender: 'Male', dob: '', vaccinated: 'Yes',
  });

  const setTab = (tab: AccountTab) => {
    setParams({ tab });
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInForm.email.trim() || !signInForm.password.trim()) {
      setSignInError('Please enter your email address and password.');
      return;
    }
    setSignInError('');
    signInWithEmail(signInForm.email.trim());
    showToast('Signed in to MR SAM');
  };

  const handleGoogleSSO = () => {
    signInWithGoogle();
    showToast('Signed in with Google');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!regForm.firstName.trim() || !regForm.lastName.trim() || !regForm.email.trim() || !regForm.phone.trim() || !regForm.password.trim()) {
      setRegError('Please fill in all required fields marked with *.');
      return;
    }
    if (!/^\d{10}$/.test(regForm.phone.replace(/\s/g, ''))) {
      setRegError('Please enter a valid 10-digit mobile number.');
      return;
    }
    setRegError('');
    registerCustomer({
      firstName: regForm.firstName.trim(),
      lastName: regForm.lastName.trim(),
      email: regForm.email.trim(),
      phone: regForm.phone.trim(),
    });
    setRegSuccess(true);
    showToast('Account created! Confirmation sent to your email.');
  };

  const openAddressEditor = (kind: 'billing' | 'shipping') => {
    const existing = kind === 'billing' ? user?.billingAddress : user?.shippingAddress;
    setAddrForm(
      existing ?? {
        firstName: user?.firstName ?? '',
        lastName: user?.lastName ?? '',
        company: '',
        street1: '',
        street2: '',
        city: '',
        state: '',
        pincode: '',
        phone: user?.phone ?? '',
        email: user?.email ?? '',
      }
    );
    setEditingAddr(kind);
  };

  const handleSaveAddress = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAddr) return;
    if (!addrForm.firstName || !addrForm.lastName || !addrForm.street1 || !addrForm.city || !addrForm.state || !addrForm.pincode || !addrForm.phone || !addrForm.email) {
      showToast('Please fill all required address fields', 'error');
      return;
    }
    saveAddress(editingAddr, addrForm);
    setEditingAddr(null);
    showToast(`${editingAddr === 'billing' ? 'Billing' : 'Shipping'} address saved`);
  };

  const openAddPet = () => {
    setEditingPet(null);
    setPetForm({ type: 'Dog', breed: 'Labrador', name: '', gender: 'Male', dob: '', vaccinated: 'Yes' });
    setPetModalOpen(true);
  };

  const openEditPet = (pet: PetProfile) => {
    setEditingPet(pet);
    setPetForm({
      type: pet.type,
      breed: pet.breed,
      name: pet.name,
      gender: pet.gender,
      dob: pet.dob,
      vaccinated: pet.vaccinated,
    });
    setPetModalOpen(true);
  };

  const handleSavePet = (e: React.FormEvent) => {
    e.preventDefault();
    if (!petForm.name.trim() || !petForm.dob) {
      showToast('Please enter your pet name and date of birth', 'error');
      return;
    }
    if (editingPet) {
      updatePet({ ...petForm, id: editingPet.id });
      showToast(`Updated ${petForm.name}'s profile`);
    } else {
      addPet(petForm);
      showToast(`Added ${petForm.name} to My Pets`);
    }
    setPetModalOpen(false);
  };

  // ── Signed-Out View (Sign In / Sign Up + Google SSO + Vendor Registration) ──
  if (!user) {
    return (
      <main id="main-content" className="account-page page-content">
        <div className="container">
          <div className="auth-shell">
            <div className="auth-card">
              <div className="auth-card__logo">
                <Link to="/">
                  <img src={BRAND.logoUrl} alt={BRAND.logoAlt} width={140} height={56} style={{ width: 140, height: 'auto' }} />
                </Link>
              </div>

              {/* Sign In / Sign Up Tabs */}
              <div className="auth-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'signin'}
                  className={`auth-tab${authMode === 'signin' ? ' auth-tab--active' : ''}`}
                  onClick={() => setAuthMode('signin')}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={authMode === 'signup'}
                  className={`auth-tab${authMode === 'signup' ? ' auth-tab--active' : ''}`}
                  onClick={() => setAuthMode('signup')}
                >
                  Sign Up
                </button>
              </div>

              {authMode === 'signin' ? (
                <div className="auth-panel">
                  <h1 className="signin-title">Welcome back</h1>
                  <p className="signin-sub">Sign in to manage bookings, orders, and pet profiles</p>

                  {/* Google SSO */}
                  <button type="button" className="google-sso-btn" onClick={handleGoogleSSO}>
                    <GoogleIcon />
                    <span>Continue with Google</span>
                  </button>

                  <div className="auth-divider"><span>or sign in with email</span></div>

                  <form onSubmit={handleSignIn} noValidate className="signin-form" aria-label="Sign in form">
                    <div className="form-group">
                      <label htmlFor="si-email" className="form-label">Username or email address <span className="required">*</span></label>
                      <input
                        id="si-email"
                        type="email"
                        className="form-input"
                        placeholder="you@example.com"
                        value={signInForm.email}
                        onChange={e => setSignInForm(f => ({ ...f, email: e.target.value }))}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="si-password" className="form-label">Password <span className="required">*</span></label>
                      <input
                        id="si-password"
                        type="password"
                        className="form-input"
                        placeholder="Enter password"
                        value={signInForm.password}
                        onChange={e => setSignInForm(f => ({ ...f, password: e.target.value }))}
                      />
                    </div>
                    <div className="signin-row">
                      <label className="remember-check">
                        <input
                          type="checkbox"
                          checked={signInForm.remember}
                          onChange={e => setSignInForm(f => ({ ...f, remember: e.target.checked }))}
                        />
                        <span>Remember me</span>
                      </label>
                      <a href="#forgot" className="forgot-link" onClick={e => { e.preventDefault(); showToast('Password reset link sent (prototype)', 'info'); }}>
                        Lost your password?
                      </a>
                    </div>
                    {signInError && <p className="form-error" role="alert">{signInError}</p>}
                    <Button type="submit" variant="primary" size="lg" fullWidth>Sign In</Button>
                  </form>

                  <div className="prototype-note" role="note" style={{ marginTop: 16, marginBottom: 0 }}>
                    ℹ️ <strong>Prototype Auth:</strong> Google SSO &amp; Email login are simulated locally until connected to live OAuth / WooCommerce backend.
                  </div>
                </div>
              ) : (
                <div className="auth-panel">
                  <h1 className="signin-title">Customer Registration</h1>
                  <p className="signin-sub">Create your MR SAM account to book services &amp; shop</p>

                  {/* Google SSO */}
                  <button type="button" className="google-sso-btn" onClick={handleGoogleSSO}>
                    <GoogleIcon />
                    <span>Sign up with Google</span>
                  </button>

                  <div className="auth-divider"><span>or register with email</span></div>

                  {regSuccess ? (
                    <div className="reg-success">
                      <CheckCircle2 size={32} color="#15803d" />
                      <h3>Registration complete!</h3>
                      <p>A confirmation has been sent to your email ID.</p>
                    </div>
                  ) : (
                    <form onSubmit={handleRegister} noValidate className="signin-form" aria-label="Customer registration form">
                      <div className="form-grid-2">
                        <div className="form-group">
                          <label htmlFor="reg-fn" className="form-label">First Name <span className="required">*</span></label>
                          <input id="reg-fn" className="form-input" value={regForm.firstName}
                            onChange={e => setRegForm(f => ({ ...f, firstName: e.target.value }))} />
                        </div>
                        <div className="form-group">
                          <label htmlFor="reg-ln" className="form-label">Last Name <span className="required">*</span></label>
                          <input id="reg-ln" className="form-input" value={regForm.lastName}
                            onChange={e => setRegForm(f => ({ ...f, lastName: e.target.value }))} />
                        </div>
                      </div>
                      <div className="form-group">
                        <label htmlFor="reg-email" className="form-label">Email <span className="required">*</span></label>
                        <input id="reg-email" type="email" className="form-input" value={regForm.email}
                          onChange={e => setRegForm(f => ({ ...f, email: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label htmlFor="reg-phone" className="form-label">Mobile Number <span className="required">*</span></label>
                        <input id="reg-phone" type="tel" className="form-input" placeholder="10-digit mobile number" maxLength={10}
                          value={regForm.phone} onChange={e => setRegForm(f => ({ ...f, phone: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label htmlFor="reg-pass" className="form-label">Password <span className="required">*</span></label>
                        <input id="reg-pass" type="password" className="form-input"
                          value={regForm.password} onChange={e => setRegForm(f => ({ ...f, password: e.target.value }))} />
                      </div>
                      {regError && <p className="form-error" role="alert">{regError}</p>}
                      <Button type="submit" variant="primary" size="lg" fullWidth>Sign Up</Button>
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Vendor Registration Card (per MR SAM PDF) */}
            <aside className="vendor-promo-card" aria-label="Vendor Registration">
              <div className="vendor-promo-card__icon"><Store size={28} /></div>
              <h2 className="vendor-promo-card__title">Vendor Registration</h2>
              <p className="vendor-promo-card__desc">
                Offer grooming, vet consultations, boarding, training, or sell pet products on MR SAM.
              </p>
              <ul className="vendor-promo-card__list">
                <li>✓ Email verification &amp; 24-hour onboarding</li>
                <li>✓ Dedicated Store Manager Dashboard</li>
                <li>✓ Manage bookings, pricing &amp; availability</li>
              </ul>
              <Link to="/vendor-register" className="btn btn--secondary btn--lg btn--full">
                Register As A Vendor →
              </Link>
            </aside>
          </div>
        </div>
      </main>
    );
  }

  // ── Signed-In Dashboard View ────────────────────────────────────────────────
  const fullName = [user.firstName, user.lastName].filter(Boolean).join(' ');

  return (
    <main id="main-content" className="account-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'My Account' }]} />

        <div className="account-layout">
          {/* Left sidebar matching MR SAM flow */}
          <aside className="account-sidebar" aria-label="Account navigation">
            <div className="account-avatar">
              <div className="avatar-circle" aria-hidden="true">
                {user.firstName.charAt(0).toUpperCase()}
              </div>
              <div style={{ minWidth: 0 }}>
                <div className="avatar-name">{fullName}</div>
                <div className="avatar-email">{user.email}</div>
              </div>
            </div>

            <nav>
              <ul className="account-nav">
                <li>
                  <button className={`account-nav-link${activeTab === 'dashboard' ? ' active' : ''}`} onClick={() => setTab('dashboard')}>
                    <LayoutDashboard size={16} /> Dashboard
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'addresses' ? ' active' : ''}`} onClick={() => setTab('addresses')}>
                    <MapPin size={16} /> Addresses
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'details' ? ' active' : ''}`} onClick={() => {
                    setProfileForm({ firstName: user.firstName, lastName: user.lastName, email: user.email, phone: user.phone });
                    setTab('details');
                  }}>
                    <User size={16} /> Account details
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'bookings' ? ' active' : ''}`} onClick={() => setTab('bookings')}>
                    <Calendar size={16} /> Bookings
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'orders' ? ' active' : ''}`} onClick={() => setTab('orders')}>
                    <Package size={16} /> Orders
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'pet-info' ? ' active' : ''}`} onClick={() => setTab('pet-info')}>
                    <PawPrint size={16} /> Pet info
                    {user.pets.length > 0 && <span className="nav-count">{user.pets.length}</span>}
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'mating' ? ' active' : ''}`} onClick={() => setTab('mating')}>
                    <Heart size={16} /> Mating
                  </button>
                </li>
                <li>
                  <button className={`account-nav-link${activeTab === 'adoption' ? ' active' : ''}`} onClick={() => setTab('adoption')}>
                    <Heart size={16} /> Adoption
                  </button>
                </li>
                <li>
                  <button className="account-nav-link account-nav-signout" onClick={() => { signOut(); showToast('Logged out', 'info'); }}>
                    <LogOut size={16} /> Log out
                  </button>
                </li>
              </ul>
            </nav>
          </aside>

          {/* Main Dashboard Content */}
          <div className="account-content">
            {/* 1. Dashboard */}
            {activeTab === 'dashboard' && (
              <div>
                <h1 className="account-content-heading">Dashboard</h1>
                <p className="dashboard-greeting">
                  Hello <strong>{fullName}</strong> (not {user.firstName}?{' '}
                  <button type="button" className="inline-link" onClick={signOut}>Log out</button>)
                </p>
                <p className="dashboard-sub">
                  From your account dashboard you can view your{' '}
                  <button type="button" className="inline-link" onClick={() => setTab('bookings')}>bookings &amp; orders</button>, manage your{' '}
                  <button type="button" className="inline-link" onClick={() => setTab('addresses')}>shipping and billing addresses</button>, and manage your{' '}
                  <button type="button" className="inline-link" onClick={() => setTab('pet-info')}>pet profiles</button>.
                </p>

                <div className="dashboard-cards">
                  <button className="dash-card" onClick={() => setTab('addresses')}>
                    <MapPin size={26} />
                    <span className="dash-card__title">Addresses</span>
                    <span className="dash-card__sub">Billing &amp; shipping</span>
                  </button>
                  <button className="dash-card" onClick={() => setTab('details')}>
                    <User size={26} />
                    <span className="dash-card__title">Account Details</span>
                    <span className="dash-card__sub">Profile &amp; contact</span>
                  </button>
                  <button className="dash-card" onClick={() => setTab('pet-info')}>
                    <PawPrint size={26} />
                    <span className="dash-card__title">My Pets ({user.pets.length})</span>
                    <span className="dash-card__sub">Add or edit pet info</span>
                  </button>
                  <button className="dash-card" onClick={() => setTab('bookings')}>
                    <Calendar size={26} />
                    <span className="dash-card__title">Bookings</span>
                    <span className="dash-card__sub">Grooming &amp; vet visits</span>
                  </button>
                  <button className="dash-card" onClick={() => setTab('orders')}>
                    <Package size={26} />
                    <span className="dash-card__title">Orders</span>
                    <span className="dash-card__sub">Track store orders</span>
                  </button>
                  <button className="dash-card dash-card--logout" onClick={signOut}>
                    <LogOut size={26} />
                    <span className="dash-card__title">Logout</span>
                    <span className="dash-card__sub">Sign out safely</span>
                  </button>
                </div>
              </div>
            )}

            {/* 2. Addresses */}
            {activeTab === 'addresses' && (
              <div>
                <h1 className="account-content-heading">Addresses</h1>
                <p className="dashboard-sub">The following addresses will be used on the checkout page by default.</p>

                {editingAddr ? (
                  <form onSubmit={handleSaveAddress} className="address-form-card" noValidate>
                    <div className="address-form-head">
                      <h2>{editingAddr === 'billing' ? 'Billing Address' : 'Shipping Address'}</h2>
                      <button type="button" className="btn btn--ghost btn--sm" onClick={() => setEditingAddr(null)}>Cancel</button>
                    </div>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">First name <span className="required">*</span></label>
                        <input className="form-input" value={addrForm.firstName} onChange={e => setAddrForm(f => ({ ...f, firstName: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Last name <span className="required">*</span></label>
                        <input className="form-input" value={addrForm.lastName} onChange={e => setAddrForm(f => ({ ...f, lastName: e.target.value }))} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Company name (optional)</label>
                      <input className="form-input" value={addrForm.company} onChange={e => setAddrForm(f => ({ ...f, company: e.target.value }))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Country / Region</label>
                      <input className="form-input" value="India" disabled />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Street address <span className="required">*</span></label>
                      <input className="form-input" placeholder="House number and street name" value={addrForm.street1}
                        onChange={e => setAddrForm(f => ({ ...f, street1: e.target.value }))} />
                      <input className="form-input" placeholder="Apartment, suite, unit, etc. (optional)" value={addrForm.street2}
                        onChange={e => setAddrForm(f => ({ ...f, street2: e.target.value }))} style={{ marginTop: 8 }} />
                    </div>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">Town / City <span className="required">*</span></label>
                        <input className="form-input" value={addrForm.city} onChange={e => setAddrForm(f => ({ ...f, city: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">State <span className="required">*</span></label>
                        <select className="form-input" value={addrForm.state} onChange={e => setAddrForm(f => ({ ...f, state: e.target.value }))}>
                          <option value="">Select an option…</option>
                          {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="form-grid-2">
                      <div className="form-group">
                        <label className="form-label">PIN Code <span className="required">*</span></label>
                        <input className="form-input" maxLength={6} value={addrForm.pincode} onChange={e => setAddrForm(f => ({ ...f, pincode: e.target.value }))} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Phone <span className="required">*</span></label>
                        <input className="form-input" maxLength={10} value={addrForm.phone} onChange={e => setAddrForm(f => ({ ...f, phone: e.target.value }))} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Email address <span className="required">*</span></label>
                      <input className="form-input" type="email" value={addrForm.email} onChange={e => setAddrForm(f => ({ ...f, email: e.target.value }))} />
                    </div>
                    <Button type="submit" variant="primary" size="md">Save Address</Button>
                  </form>
                ) : (
                  <div className="addresses-grid">
                    {(['billing', 'shipping'] as const).map(kind => {
                      const addr = kind === 'billing' ? user.billingAddress : user.shippingAddress;
                      return (
                        <div key={kind} className="address-card">
                          <div className="address-card__head">
                            <h3>{kind === 'billing' ? 'Billing Address' : 'Shipping Address'}</h3>
                            <button type="button" className="inline-link" onClick={() => openAddressEditor(kind)}>
                              {addr ? 'Edit' : 'Add'}
                            </button>
                          </div>
                          {addr ? (
                            <p className="address-card__body">
                              <strong>{addr.firstName} {addr.lastName}</strong><br />
                              {addr.street1}{addr.street2 ? `, ${addr.street2}` : ''}<br />
                              {addr.city}, {addr.state} – {addr.pincode}<br />
                              India<br />
                              📞 {addr.phone} · {addr.email}
                            </p>
                          ) : (
                            <p className="address-card__empty">You have not set up this type of address yet.</p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* 3. Account details */}
            {activeTab === 'details' && (
              <div>
                <h1 className="account-content-heading">Account Details</h1>
                <form
                  className="address-form-card"
                  onSubmit={e => {
                    e.preventDefault();
                    updateProfile(profileForm);
                    showToast('Account details updated');
                  }}
                >
                  <div className="form-grid-2">
                    <div className="form-group">
                      <label className="form-label">First Name</label>
                      <input className="form-input" value={profileForm.firstName} onChange={e => setProfileForm(f => ({ ...f, firstName: e.target.value }))} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Last Name</label>
                      <input className="form-input" value={profileForm.lastName} onChange={e => setProfileForm(f => ({ ...f, lastName: e.target.value }))} />
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input className="form-input" type="email" value={profileForm.email} onChange={e => setProfileForm(f => ({ ...f, email: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Mobile Number</label>
                    <input className="form-input" value={profileForm.phone} onChange={e => setProfileForm(f => ({ ...f, phone: e.target.value }))} />
                  </div>
                  <Button type="submit" variant="primary" size="md">Save Changes</Button>
                </form>
              </div>
            )}

            {/* 4. Bookings */}
            {activeTab === 'bookings' && (
              <div>
                <div className="section-top-row">
                  <h1 className="account-content-heading">My Bookings</h1>
                  <Link to="/services" className="btn btn--primary btn--sm">Book Appointment</Link>
                </div>
                <div className="prototype-note" role="note">
                  ℹ️ Sample bookings shown. Per MR SAM workflow, confirmed appointments trigger an SMS notification.
                </div>
                <div className="orders-list">
                  {SAMPLE_BOOKINGS.map(b => (
                    <div key={b.id} className="order-row">
                      <div>
                        <div className="order-id">{b.service}</div>
                        <div className="order-date">{b.id} · {b.pet} · {b.date}</div>
                      </div>
                      <span className="order-status order-status--delivered">{b.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 5. Orders */}
            {activeTab === 'orders' && (
              <div>
                <h1 className="account-content-heading">My Orders</h1>
                <div className="prototype-note" role="note">
                  ℹ️ Sample orders shown. Live order history requires backend integration.
                </div>
                <div className="orders-list">
                  {SAMPLE_ORDERS.map(order => (
                    <div key={order.id} className="order-row">
                      <div>
                        <div className="order-id">{order.id}</div>
                        <div className="order-date">{order.date} · {order.items} item{order.items !== 1 ? 's' : ''}</div>
                      </div>
                      <span className={`order-status order-status--${order.status.toLowerCase()}`}>{order.status}</span>
                      <div className="order-total">₹{order.total.toLocaleString('en-IN')}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 6. Pet Info ("My Pets") – matches PDF Pages 8-9 */}
            {activeTab === 'pet-info' && (
              <div>
                <div className="section-top-row">
                  <h1 className="account-content-heading">🐾 My Pets</h1>
                  <Button variant="primary" size="sm" onClick={openAddPet}>
                    <Plus size={15} /> Add New Pet
                  </Button>
                </div>

                {user.pets.length === 0 ? (
                  <div className="pet-empty-banner">
                    <p>No Pet has been added yet!</p>
                    <Button variant="primary" size="md" onClick={openAddPet}>Add New Pet</Button>
                  </div>
                ) : (
                  <div className="pets-table-wrap">
                    <table className="pets-table">
                      <thead>
                        <tr>
                          <th>Pet Type</th>
                          <th>Pet Breed</th>
                          <th>Gender</th>
                          <th>Pet DOB</th>
                          <th>Pet Name</th>
                          <th>Vaccinated</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {user.pets.map(pet => (
                          <tr key={pet.id}>
                            <td>{pet.type}</td>
                            <td>{pet.breed}</td>
                            <td>{pet.gender}</td>
                            <td>{pet.dob}</td>
                            <td><strong>{pet.name}</strong></td>
                            <td>{pet.vaccinated}</td>
                            <td>
                              <div className="table-actions">
                                <button type="button" className="table-action-btn" onClick={() => openEditPet(pet)} aria-label={`Edit ${pet.name}`}>
                                  <Pencil size={14} /> Edit
                                </button>
                                <button type="button" className="table-action-btn table-action-btn--del" onClick={() => { deletePet(pet.id); showToast(`Removed ${pet.name}`, 'info'); }} aria-label={`Delete ${pet.name}`}>
                                  <Trash2 size={14} /> Delete
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* 7. Mating & Adoption */}
            {(activeTab === 'mating' || activeTab === 'adoption') && (
              <div>
                <h1 className="account-content-heading">
                  {activeTab === 'mating' ? 'Pet Mating Listings' : 'Pet Adoption Listings'}
                </h1>
                <p className="dashboard-sub">
                  Manage your {activeTab} listings or browse verified profiles in the MR SAM directory.
                </p>
                <Link to={`/services/${activeTab}`} className="btn btn--primary btn--md" style={{ marginTop: 12 }}>
                  Go to {activeTab === 'mating' ? 'Pet Mating' : 'Pet Adoption'} →
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Add / Edit Pet Modal (PDF Page 8) */}
        {petModalOpen && (
          <div className="modal-backdrop" onClick={() => setPetModalOpen(false)} role="presentation">
            <div className="pet-modal" role="dialog" aria-modal="true" aria-label="Add Pet Info" onClick={e => e.stopPropagation()}>
              <div className="pet-modal__head">
                <h2>{editingPet ? 'Edit Pet Info' : 'Add Pet Info'}</h2>
                <button type="button" onClick={() => setPetModalOpen(false)} aria-label="Close modal">
                  <X size={20} />
                </button>
              </div>
              <form onSubmit={handleSavePet} className="pet-modal__form">
                <div className="form-group">
                  <label className="form-label">Pet Type <span className="required">*</span></label>
                  <select
                    className="form-input"
                    value={petForm.type}
                    onChange={e => {
                      const t = e.target.value as PetProfile['type'];
                      setPetForm(f => ({ ...f, type: t, breed: BREEDS_BY_TYPE[t][0] }));
                    }}
                  >
                    {(['Dog', 'Cat', 'Bird', 'Fish', 'Other'] as const).map(t => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Pet Breed <span className="required">*</span></label>
                  <select
                    className="form-input"
                    value={petForm.breed}
                    onChange={e => setPetForm(f => ({ ...f, breed: e.target.value }))}
                  >
                    {BREEDS_BY_TYPE[petForm.type].map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Pet Name <span className="required">*</span></label>
                  <input
                    className="form-input"
                    placeholder="Your pet name"
                    value={petForm.name}
                    onChange={e => setPetForm(f => ({ ...f, name: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Gender</label>
                  <div className="radio-row">
                    {(['Male', 'Female', 'Others'] as const).map(g => (
                      <label key={g} className="radio-pill">
                        <input type="radio" name="petGender" checked={petForm.gender === g} onChange={() => setPetForm(f => ({ ...f, gender: g }))} />
                        <span>{g}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Pet DOB <span className="required">*</span></label>
                  <input
                    type="date"
                    className="form-input"
                    value={petForm.dob}
                    onChange={e => setPetForm(f => ({ ...f, dob: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Is Pet Vaccinated?</label>
                  <div className="radio-row">
                    {(['Yes', 'No'] as const).map(v => (
                      <label key={v} className="radio-pill">
                        <input type="radio" name="petVaccinated" checked={petForm.vaccinated === v} onChange={() => setPetForm(f => ({ ...f, vaccinated: v }))} />
                        <span>{v}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="pet-modal__foot">
                  <Button type="button" variant="ghost" size="md" onClick={() => setPetModalOpen(false)}>Cancel</Button>
                  <Button type="submit" variant="primary" size="md">Save</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
