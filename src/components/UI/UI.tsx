// Shared UI components
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus, ShoppingCart, Star, Check, Eye, Heart } from 'lucide-react';
import type { Product } from '../../data/brand';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import QuickViewModal from '../QuickViewModal/QuickViewModal';
import './UI.css';

// ── Button ───────────────────────────────────────────────────────────
type BtnVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type BtnSize = 'sm' | 'md' | 'lg';

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth,
  loading,
  children,
  ...props
}: {
  variant?: BtnVariant;
  size?: BtnSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      {...props}
      className={[
        'btn',
        `btn--${variant}`,
        `btn--${size}`,
        fullWidth ? 'btn--full' : '',
        loading ? 'btn--loading' : '',
        props.className ?? '',
      ].join(' ')}
      disabled={props.disabled || loading}
    >
      {loading ? <span className="spinner" aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

// ── LinkButton ───────────────────────────────────────────────────────
export function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  fullWidth,
  children,
  className,
}: {
  to: string;
  variant?: BtnVariant;
  size?: BtnSize;
  fullWidth?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      to={to}
      className={['btn', `btn--${variant}`, `btn--${size}`, fullWidth ? 'btn--full' : '', className ?? ''].join(' ')}
    >
      {children}
    </Link>
  );
}

// ── ProductCard ──────────────────────────────────────────────────────
export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [justAdded, setJustAdded] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [quickViewOpen, setQuickViewOpen] = useState(false);

  const discount = Math.round((1 - product.price / product.mrp) * 100);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!product.inStock) return;
    addToCart(product);
    showToast(`Added ${product.name} to cart`);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <>
      <article className="product-card">
        <div className="product-card__image-wrap">
          <Link to={`/product/${product.id}`} className="product-card__image-link" tabIndex={-1}>
            <img
              src={product.image}
              alt={product.name}
              className="product-card__image"
              loading="lazy"
              decoding="async"
            />
          </Link>
          {product.badge && (
            <span className="product-card__badge">{product.badge}</span>
          )}
          <div className="product-card__overlay-actions">
            <button
              type="button"
              className={`pc-action-btn${wishlisted ? ' pc-action-btn--wished' : ''}`}
              onClick={() => {
                setWishlisted(w => !w);
                showToast(wishlisted ? 'Removed from wishlist' : `Saved ${product.name} to wishlist`, 'info');
              }}
              aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            >
              <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className="pc-action-btn"
              onClick={() => setQuickViewOpen(true)}
              aria-label={`Quick view ${product.name}`}
            >
              <Eye size={15} />
            </button>
          </div>
          {!product.inStock && (
            <div className="product-card__out-of-stock">Out of Stock</div>
          )}
        </div>

        <div className="product-card__body">
          <div className="product-card__meta-top">
            <span className="product-card__brand">{product.brand}</span>
            <span className="product-card__pack">{product.packSize}</span>
          </div>
          <Link to={`/product/${product.id}`} className="product-card__name-link">
            <h3 className="product-card__name">{product.name}</h3>
          </Link>

          <div className="product-card__rating" aria-label={`Rating: ${product.rating} out of 5`}>
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span>{product.rating}</span>
            <span className="product-card__reviews">({product.reviews})</span>
          </div>

          <div className="product-card__price-row">
            <span className="product-card__price">₹{product.price.toLocaleString('en-IN')}</span>
            {discount > 0 && (
              <>
                <span className="product-card__mrp">₹{product.mrp.toLocaleString('en-IN')}</span>
                <span className="product-card__discount">{discount}% off</span>
              </>
            )}
          </div>

          <button
            className={`product-card__add-btn${justAdded ? ' product-card__add-btn--added' : ''}`}
            onClick={handleAdd}
            disabled={!product.inStock}
            aria-label={product.inStock ? `Add ${product.name} to cart` : `${product.name} is out of stock`}
          >
            {!product.inStock ? (
              'Out of Stock'
            ) : justAdded ? (
              <><Check size={15} aria-hidden="true" /> Added</>
            ) : (
              <><ShoppingCart size={15} aria-hidden="true" /> Add to Cart</>
            )}
          </button>
        </div>
      </article>

      <QuickViewModal
        product={quickViewOpen ? product : null}
        onClose={() => setQuickViewOpen(false)}
      />
    </>
  );
}

// ── QuantitySelector ────────────────────────────────────────────────
export function QuantitySelector({
  value,
  min = 1,
  max = 99,
  onChange,
}: {
  value: number;
  min?: number;
  max?: number;
  onChange: (qty: number) => void;
}) {
  return (
    <div className="qty-selector" role="group" aria-label="Quantity">
      <button
        type="button"
        className="qty-btn"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus size={14} aria-hidden="true" />
      </button>
      <span className="qty-value" aria-live="polite" aria-atomic="true">{value}</span>
      <button
        type="button"
        className="qty-btn"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus size={14} aria-hidden="true" />
      </button>
    </div>
  );
}

// ── Rating stars ──────────────────────────────────────────────────
export function RatingStars({ rating, reviews }: { rating: number; reviews?: number }) {
  return (
    <div className="rating-stars" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          size={14}
          fill={i <= Math.round(rating) ? 'currentColor' : 'none'}
          className={i <= Math.round(rating) ? 'star--filled' : 'star--empty'}
          aria-hidden="true"
        />
      ))}
      {reviews !== undefined && (
        <span className="rating-stars__count">({reviews} reviews)</span>
      )}
    </div>
  );
}

// ── Empty state ────────────────────────────────────────────────────
export function EmptyState({
  icon = '📦',
  title,
  description,
  action,
}: {
  icon?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="empty-state">
      <div className="empty-state__icon">{icon}</div>
      <h2 className="empty-state__title">{title}</h2>
      {description && <p className="empty-state__desc">{description}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
}

// ── Section heading ───────────────────────────────────────────────
export function SectionHeading({
  title,
  subtitle,
  align = 'left',
  cta,
}: {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  cta?: React.ReactNode;
}) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <div className="section-heading__text">
        <h2 className="section-heading__title">{title}</h2>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>
      {cta && <div className="section-heading__cta">{cta}</div>}
    </div>
  );
}

// ── Breadcrumb ────────────────────────────────────────────────────
export function Breadcrumb({ crumbs }: { crumbs: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <ol className="breadcrumb__list">
        {crumbs.map((c, i) => (
          <li key={i} className="breadcrumb__item">
            {i > 0 && <span className="breadcrumb__sep" aria-hidden="true">/</span>}
            {c.href && i < crumbs.length - 1 ? (
              <Link to={c.href} className="breadcrumb__link">{c.label}</Link>
            ) : (
              <span className="breadcrumb__current" aria-current="page">{c.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
