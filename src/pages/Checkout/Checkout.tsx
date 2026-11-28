// Checkout page
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button, EmptyState, Breadcrumb } from '../../components/UI/UI';
import { BRAND } from '../../data/brand';
import './Checkout.css';

type FormData = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: 'card' | 'upi' | 'cod';
};

type FormErrors = Partial<Record<keyof FormData, string>>;

function validateForm(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.firstName.trim()) errors.firstName = 'First name is required';
  if (!data.lastName.trim()) errors.lastName = 'Last name is required';
  if (!data.email.trim() || !/\S+@\S+\.\S+/.test(data.email)) errors.email = 'Valid email is required';
  if (!data.phone.trim() || !/^\d{10}$/.test(data.phone.replace(/\s/g, ''))) errors.phone = '10-digit phone number required';
  if (!data.address.trim()) errors.address = 'Address is required';
  if (!data.city.trim()) errors.city = 'City is required';
  if (!data.state.trim()) errors.state = 'State is required';
  if (!data.pincode.trim() || !/^\d{6}$/.test(data.pincode)) errors.pincode = '6-digit PIN code required';
  return errors;
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const navigate = useNavigate();
  void navigate; // used in handleBuyNow, suppress lint
  const [step, setStep] = useState<'details' | 'review' | 'confirmed'>('details');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [form, setForm] = useState<FormData>({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', pincode: '',
    paymentMethod: 'upi',
  });

  const shipping = subtotal >= 999 ? 0 : 99;
  const total = subtotal + shipping;

  const setField = (key: keyof FormData, value: string) => {
    setForm(f => ({ ...f, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const handleNext = () => {
    const errs = validateForm(form);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep('review');
  };

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      clearCart();
      setStep('confirmed');
    }, 1200);
  };

  if (items.length === 0 && step !== 'confirmed') {
    return (
      <main id="main-content" className="checkout-page page-content">
        <div className="container">
          <EmptyState
            icon="🛒"
            title="Your cart is empty"
            description="Add items to your cart before checking out."
            action={<Link to="/shop" className="btn btn--primary btn--md">Shop Products</Link>}
          />
        </div>
      </main>
    );
  }

  if (step === 'confirmed') {
    return (
      <main id="main-content" className="checkout-page checkout-page--confirmed page-content">
        <div className="container">
          <div className="order-confirmed">
            <div className="order-confirmed__icon">✅</div>
            <h1 className="order-confirmed__title">Order Placed Successfully!</h1>
            <p className="order-confirmed__sub">
              Thank you for shopping with MR SAM. You'll receive a confirmation email shortly.
            </p>
            <div className="order-confirmed__logo">
              <img src={BRAND.logoUrl} alt={BRAND.logoAlt} width={160} height={64} style={{ width: 160, height: 'auto' }} />
            </div>
            <div className="order-confirmed__actions">
              <Link to="/account/orders" className="btn btn--primary btn--md">View My Orders</Link>
              <Link to="/" className="btn btn--outline btn--md">Back to Home</Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="checkout-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart', href: '/cart' }, { label: 'Checkout' }]} />

        {/* Logo */}
        <div className="checkout-logo">
          <Link to="/">
            <img src={BRAND.logoUrl} alt={BRAND.logoAlt} width={120} height={48} style={{ width: 120, height: 'auto' }} />
          </Link>
          <div className="checkout-secure"><Shield size={14} /> Secure Checkout</div>
        </div>

        {/* Steps indicator */}
        <div className="checkout-steps" aria-label="Checkout progress">
          <div className={`checkout-step ${step === 'details' ? 'step--active' : step === 'review' || step === 'confirmed' ? 'step--done' : ''}`}>
            <span>1</span> Details
          </div>
          <div className="checkout-step-line" />
          <div className={`checkout-step ${step === 'review' ? 'step--active' : (step as string) === 'confirmed' ? 'step--done' : ''}`}>
            <span>2</span> Review & Pay
          </div>
        </div>

        <div className="checkout-layout">
          {/* Form / Review */}
          <div className="checkout-main">
            {step === 'details' && (
              <form
                onSubmit={e => { e.preventDefault(); handleNext(); }}
                noValidate
                aria-label="Delivery details"
              >
                <section className="checkout-section">
                  <h2 className="checkout-section__heading">Contact Information</h2>
                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="firstName" className="form-label">First Name <span className="required">*</span></label>
                      <input id="firstName" className={`form-input${errors.firstName ? ' form-input--error' : ''}`}
                        value={form.firstName} onChange={e => setField('firstName', e.target.value)} autoComplete="given-name" />
                      {errors.firstName && <span className="form-error" role="alert">{errors.firstName}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="lastName" className="form-label">Last Name <span className="required">*</span></label>
                      <input id="lastName" className={`form-input${errors.lastName ? ' form-input--error' : ''}`}
                        value={form.lastName} onChange={e => setField('lastName', e.target.value)} autoComplete="family-name" />
                      {errors.lastName && <span className="form-error" role="alert">{errors.lastName}</span>}
                    </div>
                    <div className="form-group form-group--full">
                      <label htmlFor="email" className="form-label">Email <span className="required">*</span></label>
                      <input id="email" type="email" className={`form-input${errors.email ? ' form-input--error' : ''}`}
                        value={form.email} onChange={e => setField('email', e.target.value)} autoComplete="email" />
                      {errors.email && <span className="form-error" role="alert">{errors.email}</span>}
                    </div>
                    <div className="form-group form-group--full">
                      <label htmlFor="phone" className="form-label">Mobile Number <span className="required">*</span></label>
                      <input id="phone" type="tel" className={`form-input${errors.phone ? ' form-input--error' : ''}`}
                        value={form.phone} onChange={e => setField('phone', e.target.value)} autoComplete="tel" placeholder="10-digit number" />
                      {errors.phone && <span className="form-error" role="alert">{errors.phone}</span>}
                    </div>
                  </div>
                </section>

                <section className="checkout-section">
                  <h2 className="checkout-section__heading">Delivery Address</h2>
                  <div className="form-grid">
                    <div className="form-group form-group--full">
                      <label htmlFor="address" className="form-label">Street Address <span className="required">*</span></label>
                      <input id="address" className={`form-input${errors.address ? ' form-input--error' : ''}`}
                        value={form.address} onChange={e => setField('address', e.target.value)} autoComplete="street-address" />
                      {errors.address && <span className="form-error" role="alert">{errors.address}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="city" className="form-label">City <span className="required">*</span></label>
                      <input id="city" className={`form-input${errors.city ? ' form-input--error' : ''}`}
                        value={form.city} onChange={e => setField('city', e.target.value)} autoComplete="address-level2" />
                      {errors.city && <span className="form-error" role="alert">{errors.city}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="state" className="form-label">State <span className="required">*</span></label>
                      <input id="state" className={`form-input${errors.state ? ' form-input--error' : ''}`}
                        value={form.state} onChange={e => setField('state', e.target.value)} autoComplete="address-level1" />
                      {errors.state && <span className="form-error" role="alert">{errors.state}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="pincode" className="form-label">PIN Code <span className="required">*</span></label>
                      <input id="pincode" className={`form-input${errors.pincode ? ' form-input--error' : ''}`}
                        value={form.pincode} onChange={e => setField('pincode', e.target.value)} autoComplete="postal-code" placeholder="6-digit PIN" />
                      {errors.pincode && <span className="form-error" role="alert">{errors.pincode}</span>}
                    </div>
                  </div>
                </section>

                <section className="checkout-section">
                  <h2 className="checkout-section__heading">Payment Method</h2>
                  <div className="payment-options">
                    {(['upi', 'card', 'cod'] as const).map(method => (
                      <label key={method} className={`payment-option${form.paymentMethod === method ? ' payment-option--selected' : ''}`}>
                        <input type="radio" name="payment" value={method}
                          checked={form.paymentMethod === method}
                          onChange={() => setField('paymentMethod', method)} />
                        <span className="payment-option__label">
                          {method === 'upi' && '📱 UPI / Net Banking'}
                          {method === 'card' && '💳 Credit / Debit Card'}
                          {method === 'cod' && '💵 Cash on Delivery'}
                        </span>
                      </label>
                    ))}
                  </div>
                </section>

                <div className="checkout-actions">
                  <Button variant="primary" size="lg" type="submit">
                    Continue to Review →
                  </Button>
                </div>
              </form>
            )}

            {step === 'review' && (
              <div>
                <section className="checkout-section">
                  <h2 className="checkout-section__heading">Review Your Order</h2>
                  <div className="review-items">
                    {items.map(({ product, quantity }) => (
                      <div key={product.id} className="review-item">
                        <img src={product.image} alt={product.name} className="review-item__img" width={56} height={56} />
                        <div className="review-item__details">
                          <p className="review-item__name">{product.name}</p>
                          <p className="review-item__meta">{product.packSize} · Qty: {quantity}</p>
                        </div>
                        <span className="review-item__price">₹{(product.price * quantity).toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="checkout-section">
                  <h2 className="checkout-section__heading">Delivery to</h2>
                  <p className="review-address">
                    {form.firstName} {form.lastName}<br />
                    {form.address}, {form.city}, {form.state} – {form.pincode}<br />
                    {form.phone} · {form.email}
                  </p>
                </section>

                <div className="checkout-actions checkout-actions--two">
                  <button className="btn btn--ghost btn--md" onClick={() => setStep('details')} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <ArrowLeft size={14} /> Edit Details
                  </button>
                  <Button variant="primary" size="lg" onClick={handlePlaceOrder} loading={loading}>
                    Place Order · ₹{total.toLocaleString('en-IN')}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <aside className="checkout-summary" aria-label="Order summary">
            <h2 className="checkout-summary__heading">Order Summary</h2>
            <div className="checkout-summary__items">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="summary-item">
                  <span className="summary-item__name">{product.name} × {quantity}</span>
                  <span>₹{(product.price * quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
            <div className="checkout-summary__divider" />
            <div className="summary-row-sm">
              <span>Subtotal</span><span>₹{subtotal.toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row-sm">
              <span>Shipping</span>
              <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
            </div>
            <div className="checkout-summary__total">
              <span>Total</span><span>₹{total.toLocaleString('en-IN')}</span>
            </div>
            <div className="checkout-summary__secure">
              <Shield size={14} /> All payments secured
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
