import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { QuantitySelector, Button } from '../UI/UI';
import './CartDrawer.css';

const SHIPPING_THRESHOLD = 999;

export default function CartDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { items, totalItems, subtotal, removeFromCart, setQuantity } = useCart();
  const navigate = useNavigate();

  const shipping = subtotal >= SHIPPING_THRESHOLD || subtotal === 0 ? 0 : 99;
  const total = subtotal + shipping;
  const remainingForFree = Math.max(0, SHIPPING_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / SHIPPING_THRESHOLD) * 100);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="cart-drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={e => e.stopPropagation()}
      >
        <div className="cart-drawer__header">
          <div className="cart-drawer__title-row">
            <ShoppingBag size={18} aria-hidden="true" />
            <h2 className="cart-drawer__title">
              Your Cart <span>({totalItems})</span>
            </h2>
          </div>
          <button
            className="cart-drawer__close"
            onClick={onClose}
            aria-label="Close cart drawer"
          >
            <X size={20} />
          </button>
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__shipping">
            <p className="cart-drawer__shipping-text">
              {remainingForFree > 0 ? (
                <>Add <strong>₹{remainingForFree.toLocaleString('en-IN')}</strong> more for free shipping</>
              ) : (
                <>🎉 You unlocked <strong>free shipping</strong>!</>
              )}
            </p>
            <div className="cart-drawer__progress-track" aria-hidden="true">
              <div className="cart-drawer__progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>
        )}

        <div className="cart-drawer__body">
          {items.length === 0 ? (
            <div className="cart-drawer__empty">
              <div className="cart-drawer__empty-icon">🛒</div>
              <h3>Your cart is empty</h3>
              <p>Explore food, toys, and essentials for your pet.</p>
              <Button
                variant="primary"
                size="md"
                onClick={() => {
                  onClose();
                  navigate('/shop');
                }}
              >
                Browse Products
              </Button>
            </div>
          ) : (
            <ul className="cart-drawer__list">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="cart-drawer__item">
                  <Link
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="cart-drawer__img-wrap"
                  >
                    <img src={product.image} alt={product.name} />
                  </Link>
                  <div className="cart-drawer__info">
                    <Link
                      to={`/product/${product.id}`}
                      onClick={onClose}
                      className="cart-drawer__name"
                    >
                      {product.name}
                    </Link>
                    <span className="cart-drawer__pack">{product.packSize}</span>
                    <div className="cart-drawer__item-bottom">
                      <QuantitySelector
                        value={quantity}
                        onChange={q => setQuantity(product.id, q)}
                      />
                      <span className="cart-drawer__price">
                        ₹{(product.price * quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                  <button
                    className="cart-drawer__remove"
                    onClick={() => removeFromCart(product.id)}
                    aria-label={`Remove ${product.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-drawer__totals">
              <div className="cart-drawer__row">
                <span>Subtotal</span>
                <span>₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              <div className="cart-drawer__row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div className="cart-drawer__row cart-drawer__row--total">
                <span>Total</span>
                <span>₹{total.toLocaleString('en-IN')}</span>
              </div>
            </div>
            <div className="cart-drawer__actions">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => {
                  onClose();
                  navigate('/checkout');
                }}
              >
                Checkout <ArrowRight size={16} aria-hidden="true" />
              </Button>
              <Link
                to="/cart"
                onClick={onClose}
                className="cart-drawer__view-cart"
              >
                View full cart
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

