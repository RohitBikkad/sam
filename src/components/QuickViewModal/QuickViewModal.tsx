import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingCart, ArrowRight } from 'lucide-react';
import type { Product } from '../../data/brand';
import { QuantitySelector, RatingStars, Button } from '../UI/UI';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import './QuickViewModal.css';

export default function QuickViewModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [qty, setQty] = useState(1);
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    setQty(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [product, onClose]);

  if (!product) return null;

  const discount = Math.round((1 - product.price / product.mrp) * 100);

  return (
    <div className="qv-backdrop" onClick={onClose} role="presentation">
      <div
        className="qv-modal"
        role="dialog"
        aria-modal="true"
        aria-label={`Quick view: ${product.name}`}
        onClick={e => e.stopPropagation()}
      >
        <button type="button" className="qv-close" onClick={onClose} aria-label="Close quick view">
          <X size={20} />
        </button>

        <div className="qv-grid">
          <div className="qv-image-wrap">
            <img src={product.image} alt={product.name} />
            {product.badge && <span className="qv-badge">{product.badge}</span>}
          </div>

          <div className="qv-body">
            <div className="qv-meta">
              <span className="qv-brand">{product.brand}</span>
              <span className="qv-pack">{product.packSize}</span>
            </div>

            <h2 className="qv-title">{product.name}</h2>
            <RatingStars rating={product.rating} reviews={product.reviews} />

            <div className="qv-price-row">
              <span className="qv-price">₹{product.price.toLocaleString('en-IN')}</span>
              {discount > 0 && (
                <>
                  <span className="qv-mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
                  <span className="qv-discount">{discount}% off</span>
                </>
              )}
            </div>

            <p className="qv-desc">{product.description}</p>

            {product.inStock ? (
              <div className="qv-actions">
                <div className="qv-qty-row">
                  <span>Quantity:</span>
                  <QuantitySelector value={qty} onChange={setQty} />
                </div>
                <div className="qv-btns">
                  <Button
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={() => {
                      addToCart(product, qty);
                      showToast(`Added ${qty} × ${product.name} to cart`);
                      onClose();
                    }}
                  >
                    <ShoppingCart size={16} /> Add to Cart
                  </Button>
                  <Button
                    variant="secondary"
                    size="md"
                    fullWidth
                    onClick={() => {
                      addToCart(product, qty);
                      onClose();
                      navigate('/checkout');
                    }}
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            ) : (
              <p className="qv-oos">Currently Out of Stock</p>
            )}

            <Link to={`/product/${product.id}`} onClick={onClose} className="qv-full-link">
              View full product details <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

