// Product Detail page – with interactive PIN checker & product info tabs
import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowLeft, Truck, RotateCcw, Shield, MapPin, Check } from 'lucide-react';
import { PRODUCTS } from '../../data/brand';
import { Button, QuantitySelector, RatingStars, Breadcrumb, EmptyState } from '../../components/UI/UI';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import './ProductDetail.css';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [qty, setQty] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeTab, setActiveTab] = useState<'desc' | 'specs' | 'delivery'>('desc');
  const [pincode, setPincode] = useState('');
  const [pinStatus, setPinStatus] = useState<'idle' | 'valid' | 'invalid'>('idle');

  const product = PRODUCTS.find(p => p.id === id);

  if (!product) {
    return (
      <main id="main-content" className="page-content">
        <div className="container" style={{ paddingTop: 40 }}>
          <EmptyState
            icon="🔍"
            title="Product not found"
            description="The product you're looking for doesn't exist or has been removed."
            action={<Link to="/shop" className="btn btn--primary btn--md">Browse all products</Link>}
          />
        </div>
      </main>
    );
  }

  const discount = Math.round((1 - product.price / product.mrp) * 100);
  const relatedProducts = PRODUCTS.filter(p => p.pet === product.pet && p.id !== product.id).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, qty);
    showToast(`Added to cart – ${product.name}`);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/cart');
  };

  const handlePinCheck = (e: React.FormEvent) => {
    e.preventDefault();
    if (/^\d{6}$/.test(pincode.trim())) {
      setPinStatus('valid');
    } else {
      setPinStatus('invalid');
    }
  };

  return (
    <main id="main-content" className="product-detail-page page-content">
      <div className="container">
        <Breadcrumb crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/shop' },
          { label: product.pet.charAt(0).toUpperCase() + product.pet.slice(1), href: `/shop?pet=${product.pet}` },
          { label: product.name },
        ]} />

        <div className="product-detail__layout">
          {/* Image */}
          <div className="product-detail__image-col">
            <div className="product-detail__image-wrap">
              <img
                src={product.image}
                alt={product.name}
                className="product-detail__image"
                width={600}
                height={450}
              />
              {product.badge && (
                <span className="product-detail__badge">{product.badge}</span>
              )}
              {!product.inStock && (
                <div className="product-detail__oos-overlay">Out of Stock</div>
              )}
            </div>
          </div>

          {/* Summary */}
          <div className="product-detail__summary">
            <p className="product-detail__brand">{product.brand}</p>
            <h1 className="product-detail__name">{product.name}</h1>

            <div className="product-detail__variant-box">
              <span className="variant-label">Selected Pack Size:</span>
              <span className="variant-chip">{product.packSize}</span>
            </div>

            <RatingStars rating={product.rating} reviews={product.reviews} />

            {/* Price */}
            <div className="product-detail__price-block">
              <span className="product-detail__price">₹{product.price.toLocaleString('en-IN')}</span>
              {discount > 0 && (
                <>
                  <span className="product-detail__mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
                  <span className="product-detail__discount">{discount}% off</span>
                </>
              )}
            </div>

            {/* Availability */}
            <div className={`product-detail__avail ${product.inStock ? 'avail--in' : 'avail--out'}`}>
              <span className="avail-dot" aria-hidden="true" />
              {product.inStock ? 'In Stock · Ready to dispatch' : 'Currently Out of Stock'}
            </div>

            {/* Quantity + CTA */}
            {product.inStock && (
              <div className="product-detail__purchase">
                <div className="product-detail__qty-row">
                  <label className="product-detail__qty-label">Quantity</label>
                  <QuantitySelector value={qty} onChange={setQty} />
                </div>

                <div className="product-detail__ctas">
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleAddToCart}
                    aria-live="polite"
                  >
                    <ShoppingCart size={18} aria-hidden="true" />
                    {addedToCart ? '✓ Added to Cart' : 'Add to Cart'}
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    fullWidth
                    onClick={handleBuyNow}
                  >
                    Buy Now
                  </Button>
                </div>
              </div>
            )}

            {!product.inStock && (
              <div className="product-detail__oos-msg">
                <p>This product is currently out of stock.</p>
                <Link to="/shop" className="btn btn--outline btn--md" style={{ marginTop: 12, display: 'inline-flex' }}>
                  Browse similar products
                </Link>
              </div>
            )}

            {/* Interactive PIN code checker */}
            <div className="pin-checker">
              <form onSubmit={handlePinCheck} className="pin-checker__form">
                <MapPin size={16} className="pin-checker__icon" aria-hidden="true" />
                <label htmlFor="pin-input" className="sr-only">Delivery PIN Code</label>
                <input
                  id="pin-input"
                  type="text"
                  maxLength={6}
                  placeholder="Enter 6-digit PIN code"
                  value={pincode}
                  onChange={e => {
                    setPincode(e.target.value);
                    if (pinStatus !== 'idle') setPinStatus('idle');
                  }}
                  className="pin-checker__input"
                />
                <button type="submit" className="pin-checker__btn">Check</button>
              </form>
              {pinStatus === 'valid' && (
                <p className="pin-checker__msg pin-checker__msg--ok">
                  <Check size={14} /> Delivery available to <strong>{pincode}</strong>. {product.price >= 999 ? 'Eligible for free shipping!' : 'Standard shipping ₹99 (free above ₹999).'}
                </p>
              )}
              {pinStatus === 'invalid' && (
                <p className="pin-checker__msg pin-checker__msg--err">
                  Please enter a valid 6-digit Indian PIN code.
                </p>
              )}
            </div>

            {/* Delivery & returns info */}
            <div className="product-detail__meta-cards">
              <div className="meta-card">
                <Truck size={18} aria-hidden="true" />
                <div>
                  <div className="meta-card__label">Delivery</div>
                  <div className="meta-card__value">Available across India. Free shipping on orders ₹999+.</div>
                </div>
              </div>
              <div className="meta-card">
                <RotateCcw size={18} aria-hidden="true" />
                <div>
                  <div className="meta-card__label">Returns</div>
                  <div className="meta-card__value">7-day return on damaged or incorrect items. See <Link to="/refund-policy">Refund Policy</Link>.</div>
                </div>
              </div>
              <div className="meta-card">
                <Shield size={18} aria-hidden="true" />
                <div>
                  <div className="meta-card__label">Secure Payment</div>
                  <div className="meta-card__value">UPI, cards, and Cash on Delivery supported.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Product Info Tabs */}
        <section className="product-detail__tabs-section" aria-label="Product information">
          <div className="pd-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'desc'}
              className={`pd-tab${activeTab === 'desc' ? ' active' : ''}`}
              onClick={() => setActiveTab('desc')}
            >
              Description
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'specs'}
              className={`pd-tab${activeTab === 'specs' ? ' active' : ''}`}
              onClick={() => setActiveTab('specs')}
            >
              Pack &amp; Specifications
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'delivery'}
              className={`pd-tab${activeTab === 'delivery' ? ' active' : ''}`}
              onClick={() => setActiveTab('delivery')}
            >
              Delivery &amp; Returns
            </button>
          </div>

          <div className="pd-tab-panel" role="tabpanel">
            {activeTab === 'desc' && (
              <p className="product-desc-text">{product.description}</p>
            )}
            {activeTab === 'specs' && (
              <dl className="pd-specs-list">
                <div><dt>Brand</dt><dd>{product.brand}</dd></div>
                <div><dt>Pack Size / Variant</dt><dd>{product.packSize}</dd></div>
                <div><dt>Suitable For</dt><dd>{product.pet.charAt(0).toUpperCase() + product.pet.slice(1)}</dd></div>
                <div><dt>Category</dt><dd>{product.category.replace('-', ' & ')}</dd></div>
                <div><dt>Availability</dt><dd>{product.inStock ? 'In Stock' : 'Out of Stock'}</dd></div>
              </dl>
            )}
            {activeTab === 'delivery' && (
              <p className="product-desc-text">
                Orders above ₹999 qualify for free shipping across India; standard shipping is ₹99. Unopened or damaged products can be returned within 7 days of delivery as per our{' '}
                <Link to="/refund-policy" style={{ color: 'var(--color-primary-dark)', textDecoration: 'underline' }}>Refund Policy</Link>.
              </p>
            )}
          </div>
        </section>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="product-detail__related" aria-labelledby="related-heading">
            <h2 id="related-heading" className="product-section-heading">You may also like</h2>
            <div className="related-grid">
              {relatedProducts.map(p => (
                <article key={p.id} className="related-card">
                  <Link to={`/product/${p.id}`} className="related-card__img-link">
                    <img src={p.image} alt={p.name} className="related-card__img" loading="lazy" />
                  </Link>
                  <div className="related-card__body">
                    <p className="related-card__brand">{p.brand}</p>
                    <Link to={`/product/${p.id}`} className="related-card__name">{p.name}</Link>
                    <p className="related-card__price">₹{p.price.toLocaleString('en-IN')}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <div style={{ marginTop: 24 }}>
          <button className="btn btn--ghost btn--sm" onClick={() => navigate(-1)} style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ArrowLeft size={14} /> Back
          </button>
        </div>
      </div>

      {/* Mobile sticky CTA */}
      {product.inStock && (
        <div className="mobile-purchase-bar" role="complementary" aria-label="Purchase action">
          <div className="mobile-purchase-bar__price">₹{product.price.toLocaleString('en-IN')}</div>
          <Button variant="primary" size="md" onClick={handleAddToCart} style={{ flex: 1 }}>
            <ShoppingCart size={16} /> Add to Cart
          </Button>
          <Button variant="secondary" size="md" onClick={handleBuyNow} style={{ flex: 1 }}>
            Buy Now
          </Button>
        </div>
      )}
    </main>
  );
}
