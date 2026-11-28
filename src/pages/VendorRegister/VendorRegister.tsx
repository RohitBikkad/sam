// Vendor Registration Page – matches MR SAM Vendor Registration PDF workflow
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { Breadcrumb, Button } from '../../components/UI/UI';
import { useToast } from '../../context/ToastContext';
import './VendorRegister.css';

const STORE_CATEGORIES = [
  'Pet Grooming',
  'Veterinarian / Pet Doctor',
  'Pet Vaccination',
  'Health Checkup',
  'Pet Food & Accessories',
  'Pet Boarding',
  'Pet Trainer',
  'Pet Walker / Sitter',
];

const BUSINESS_TYPES = [
  'Sole Proprietorship',
  'Partnership',
  'Private Limited (Pvt. Ltd.)',
  'LLP',
  'Individual Practitioner',
];

const INDIAN_STATES = [
  'Andhra Pradesh', 'Delhi', 'Goa', 'Gujarat', 'Haryana', 'Karnataka', 'Kerala',
  'Madhya Pradesh', 'Maharashtra', 'Punjab', 'Rajasthan', 'Tamil Nadu',
  'Telangana', 'Uttar Pradesh', 'West Bengal',
];

export default function VendorRegisterPage() {
  const { showToast } = useToast();
  const [codeSent, setCodeSent] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    email: '',
    verificationCode: '',
    firstName: '',
    lastName: '',
    storeName: '',
    categories: [] as string[],
    address1: '',
    address2: '',
    city: '',
    state: '',
    postcode: '',
    storePhone: '',
    businessName: '',
    businessType: 'Sole Proprietorship',
    businessRegNo: '',
    gstNo: '',
    panNo: '',
    bankDetails: '',
    panFileName: '',
    agreeCompliance: false,
    agreeDisplay: false,
    agreePayment: false,
    password: '',
    confirmPassword: '',
    agreeTerms: false,
  });

  const storeSlug = form.storeName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'your_store';

  const toggleCategory = (cat: string) => {
    setForm(f => ({
      ...f,
      categories: f.categories.includes(cat)
        ? f.categories.filter(c => c !== cat)
        : [...f.categories, cat],
    }));
  };

  const handleSendCode = () => {
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) {
      showToast('Enter a valid email address first', 'error');
      return;
    }
    setCodeSent(true);
    showToast('Verification code sent to your email (prototype: enter any 6 digits)', 'info');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !form.email || !form.verificationCode || !form.firstName || !form.storeName ||
      !form.address1 || !form.state || !form.postcode || !form.storePhone || !form.businessName ||
      !form.panFileName || !form.password || !form.confirmPassword
    ) {
      setError('Please complete all mandatory fields marked with * (including PAN card copy).');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!form.agreeCompliance || !form.agreeDisplay || !form.agreePayment || !form.agreeTerms) {
      setError('Please check all mandatory compliance and Terms & Conditions checkboxes.');
      return;
    }
    setError('');
    setSubmitted(true);
    showToast('Vendor application submitted!');
  };

  if (submitted) {
    return (
      <main id="main-content" className="vendor-reg-page page-content">
        <div className="container">
          <div className="vendor-submitted-card">
            <CheckCircle2 size={48} color="#15803d" />
            <h1>Vendor Application Submitted!</h1>
            <p>
              A confirmation email has been sent to <strong>{form.email}</strong>.
            </p>
            <div className="vendor-approval-box">
              <ShieldCheck size={20} />
              <span>
                <strong>Approval takes 24 business hours.</strong> Once approved by the MR SAM team, you will receive your Store Manager Dashboard link.
              </span>
            </div>
            <div className="vendor-submitted-actions">
              <Link to="/account" className="btn btn--primary btn--md">Go to Sign In</Link>
              <Link to="/" className="btn btn--outline btn--md">Back to Home</Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="vendor-reg-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Account', href: '/account' },
          { label: 'Vendor Registration' },
        ]} />

        <div className="vendor-reg-header">
          <div className="vendor-reg-eyebrow">SIGN-UP</div>
          <h1 className="vendor-reg-title">Vendor Registration</h1>
          <p className="vendor-reg-sub">
            Partner with MR SAM INDIA PVT. LTD. to offer pet services or sell pet products.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="vendor-reg-form" noValidate>
          <div className="prototype-note" role="note">
            ℹ️ <strong>Prototype Form:</strong> Verification code &amp; file uploads are simulated locally until connected to the live WCFM / WooCommerce vendor backend.
          </div>

          {/* Email + OTP */}
          <div className="vr-section">
            <h2 className="vr-section__title">1. Account &amp; Email Verification</h2>
            <div className="form-group">
              <label className="form-label">Email <span className="required">*</span></label>
              <div className="vr-email-row">
                <input
                  type="email"
                  className="form-input"
                  placeholder="vendor@example.com"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                />
                <button type="button" className="btn btn--outline btn--md" onClick={handleSendCode}>
                  <Mail size={15} /> {codeSent ? 'Re-send Code' : 'Send Code'}
                </button>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Verification Code <span className="required">*</span></label>
              <input
                className="form-input"
                placeholder="Enter 6-digit code sent to email"
                value={form.verificationCode}
                onChange={e => setForm(f => ({ ...f, verificationCode: e.target.value }))}
              />
            </div>
            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">First Name <span className="required">*</span></label>
                <input className="form-input" value={form.firstName} onChange={e => setForm(f => ({ ...f, firstName: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Last Name</label>
                <input className="form-input" value={form.lastName} onChange={e => setForm(f => ({ ...f, lastName: e.target.value }))} />
              </div>
            </div>
          </div>

          {/* Store Details */}
          <div className="vr-section">
            <h2 className="vr-section__title">2. Store &amp; Location Details</h2>
            <div className="form-group">
              <label className="form-label">Store Name <span className="required">*</span></label>
              <input className="form-input" value={form.storeName} onChange={e => setForm(f => ({ ...f, storeName: e.target.value }))} />
              <span className="vr-hint">Store URL preview: https://mymrsam.com/store/{storeSlug}</span>
            </div>

            <div className="form-group">
              <label className="form-label">Store Categories (select all that apply)</label>
              <div className="vr-cat-grid">
                {STORE_CATEGORIES.map(cat => (
                  <label key={cat} className={`vr-cat-chip${form.categories.includes(cat) ? ' active' : ''}`}>
                    <input
                      type="checkbox"
                      checked={form.categories.includes(cat)}
                      onChange={() => toggleCategory(cat)}
                    />
                    <span>{cat}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Address 1 <span className="required">*</span></label>
              <input className="form-input" value={form.address1} onChange={e => setForm(f => ({ ...f, address1: e.target.value }))} />
            </div>
            <div className="form-group">
              <label className="form-label">Address 2</label>
              <input className="form-input" value={form.address2} onChange={e => setForm(f => ({ ...f, address2: e.target.value }))} />
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">Country <span className="required">*</span></label>
                <input className="form-input" value="India" disabled />
              </div>
              <div className="form-group">
                <label className="form-label">City / Town</label>
                <input className="form-input" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))} />
              </div>
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">State / County <span className="required">*</span></label>
                <select className="form-input" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))}>
                  <option value="">Select an option…</option>
                  {INDIAN_STATES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Postcode / Zip <span className="required">*</span></label>
                <input className="form-input" maxLength={6} value={form.postcode} onChange={e => setForm(f => ({ ...f, postcode: e.target.value }))} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Store Phone <span className="required">*</span></label>
              <input className="form-input" maxLength={10} value={form.storePhone} onChange={e => setForm(f => ({ ...f, storePhone: e.target.value }))} />
            </div>
          </div>

          {/* Business & KYC */}
          <div className="vr-section">
            <h2 className="vr-section__title">3. Business &amp; KYC Documents</h2>
            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">Business Name <span className="required">*</span></label>
                <input className="form-input" value={form.businessName} onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Business Type <span className="required">*</span></label>
                <select className="form-input" value={form.businessType} onChange={e => setForm(f => ({ ...f, businessType: e.target.value }))}>
                  {BUSINESS_TYPES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
              </div>
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">GST Registration Number</label>
                <input className="form-input" value={form.gstNo} onChange={e => setForm(f => ({ ...f, gstNo: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">PAN Number</label>
                <input className="form-input" value={form.panNo} onChange={e => setForm(f => ({ ...f, panNo: e.target.value }))} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">PAN Card Copy <span className="required">*</span></label>
              <input
                type="file"
                className="form-input"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={e => setForm(f => ({ ...f, panFileName: e.target.files?.[0]?.name ?? '' }))}
              />
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">Business Registration Certificate</label>
                <input type="file" className="form-input" accept=".pdf,.jpg,.jpeg,.png" />
              </div>
              <div className="form-group">
                <label className="form-label">Cancelled Cheque / Bank Statement</label>
                <input type="file" className="form-input" accept=".pdf,.jpg,.jpeg,.png" />
              </div>
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">Doctor's Certificate (if applicable)</label>
                <input type="file" className="form-input" accept=".pdf,.jpg,.jpeg,.png" />
              </div>
              <div className="form-group">
                <label className="form-label">Other Licenses (e.g. FSSAI for pet food)</label>
                <input type="file" className="form-input" accept=".pdf,.jpg,.jpeg,.png" />
              </div>
            </div>
          </div>

          {/* Agreements & Password */}
          <div className="vr-section">
            <h2 className="vr-section__title">4. Agreements &amp; Password</h2>

            <div className="vr-checks">
              <label className="vr-check">
                <input type="checkbox" checked={form.agreeCompliance} onChange={e => setForm(f => ({ ...f, agreeCompliance: e.target.checked }))} />
                <span>Agreement to comply with platform policies, including product quality standards, delivery timelines, and return policies. <span className="required">*</span></span>
              </label>
              <label className="vr-check">
                <input type="checkbox" checked={form.agreeDisplay} onChange={e => setForm(f => ({ ...f, agreeDisplay: e.target.checked }))} />
                <span>Authorization for the platform to display products and business information on their website or app. <span className="required">*</span></span>
              </label>
              <label className="vr-check">
                <input type="checkbox" checked={form.agreePayment} onChange={e => setForm(f => ({ ...f, agreePayment: e.target.checked }))} />
                <span>Payment terms and conditions (e.g., commission rates, payment cycles). <span className="required">*</span></span>
              </label>
            </div>

            <div className="vr-grid-2">
              <div className="form-group">
                <label className="form-label">Password <span className="required">*</span></label>
                <input type="password" className="form-input" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm Password <span className="required">*</span></label>
                <input type="password" className="form-input" value={form.confirmPassword} onChange={e => setForm(f => ({ ...f, confirmPassword: e.target.value }))} />
              </div>
            </div>

            <label className="vr-check" style={{ marginTop: 8 }}>
              <input type="checkbox" checked={form.agreeTerms} onChange={e => setForm(f => ({ ...f, agreeTerms: e.target.checked }))} />
              <span>I agree to the <Link to="/terms" style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}>Terms &amp; Conditions</Link> <span className="required">*</span></span>
            </label>
          </div>

          {error && <p className="form-error" role="alert">{error}</p>}

          <div className="vr-submit-row">
            <Button type="submit" variant="primary" size="lg">Register</Button>
          </div>
        </form>
      </div>
    </main>
  );
}

