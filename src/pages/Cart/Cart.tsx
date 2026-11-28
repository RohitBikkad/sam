// Cart page
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { QuantitySelector, Button, EmptyState, Breadcrumb } from '../../components/UI/UI';
import { TRUST_SIGNALS } from '../../data/brand';
import './Cart.css';

const SHIPPING_THRESHOLD = 999; // free shipping above this

export default function CartPage() {
  const { items, totalItems, subtotal, removeFromCart, setQuantity } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal >= SHIPPING_THRESHOLD ? 0 : 99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <main id="main-content" className="cart-page page-content">
        <div className="container">
          <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
          <EmptyState
            icon="🛒"
            title="Your cart is empty"
            description="You haven't added anything yet. Browse products and add items to your cart."
            action={
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <Link to="/shop" className="btn btn--primary btn--md">Shop Products</Link>
                <Link to="/services" className="btn btn--outline btn--md">Explore Services</Link>
              </div>
            }
          />
        </div>
      </main>
    );
  }

  return (
    <main id="main-content" className="cart-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[{ label: 'Home', href: '/' }, { label: 'Cart' }]} />
        <h1 className="cart-heading">
          Your Cart <span className="cart-count">({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
        </h1>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {/* Shipping notice */}
            {shipping > 0 && (
              <div className="shipping-notice">
                🚚 Add items worth <strong>₹{(SHIPPING_THRESHOLD - subtotal).toLocaleString('en-IN')}</strong> more for <strong>free shipping</strong>
              </div>
            )}
            {shipping === 0 && (
              <div className="shipping-notice shipping-notice--free">
                🎉 You qualify for <strong>free shipping</strong>!
              </div>
            )}

            <ul aria-label="Cart items">
              {items.map(({ product, quantity }) => {
                const lineTotal = product.price * quantity;
                return (
                  <li key={product.id} className="cart-item">
                    <Link to={`/product/${product.id}`} className="cart-item__image-link">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="cart-item__image"
                        width={80}
                        height={80}
                      />
                    </Link>
                    <div className="cart-item__details">
                      <p className="cart-item__brand">{product.brand}</p>
                      <Link to={`/product/${product.id}`} className="cart-item__name">{product.name}</Link>
                      <p className="cart-item__pack">{product.packSize}</p>
                      {!product.inStock && (
                        <p className="cart-item__oos">⚠️ This item is currently out of stock</p>
                      )}
                    </div>
                    <div className="cart-item__actions">
                      <QuantitySelector value={quantity} onChange={q => setQuantity(product.id, q)} />
                      <div className="cart-item__price">₹{lineTotal.toLocaleString('en-IN')}</div>
                      <button
                        className="cart-item__remove"
                        onClick={() => removeFromCart(product.id)}
                        aria-label={`Remove ${product.name} from cart`}
                      >
                        <Trash2 size={16} aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>

            <button
              className="btn btn--ghost btn--sm"
              onClick={() => navigate(-1)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 16 }}
            >
              <ArrowLeft size={14} /> Continue Shopping
            </button>
          </div>

          {/* Summary */}
          <aside className="cart-summary" aria-label="Order summary">
            <h2 className="cart-summary__heading">Order Summary</h2>

            <div className="cart-summary__rows">
              <div className="summary-row">
                <span>Subtotal ({totalItems} item{totalItems !== 1 ? 's' : ''})</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="free-shipping">Free</span> : `₹${shipping}`}</span>
              </div>
            </div>

            <div className="cart-summary__total">
              <span>Total</span>
              <span>₹{total.toLocaleString('en-IN')}</span>
            </div>

            <p className="cart-summary__taxes">Inclusive of all taxes</p>

            <Button
              variant="primary"
              size="lg"
              fullWidth
              onClick={() => navigate('/checkout')}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              Proceed to Checkout
            </Button>

            <div className="cart-summary__secure">🔒 Secure checkout</div>

            {/* Trust */}
            <div className="cart-summary__trust">
              {TRUST_SIGNALS.map(t => (
                <div key={t.label} className="cart-trust-item">
                  <span aria-hidden="true">{t.icon}</span>
                  <span>{t.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

