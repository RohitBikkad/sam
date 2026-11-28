// Shop / Category page
import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { PRODUCTS, PET_CATEGORIES, PRODUCT_CATEGORIES, BRANDS, type Product } from '../../data/brand';
import { ProductCard, EmptyState, Breadcrumb } from '../../components/UI/UI';
import './Shop.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'name', label: 'Name A–Z' },
  { value: 'rating', label: 'Top Rated' },
];

function sortProducts(products: Product[], sort: string) {
  return [...products].sort((a, b) => {
    if (sort === 'price-asc') return a.price - b.price;
    if (sort === 'price-desc') return b.price - a.price;
    if (sort === 'name') return a.name.localeCompare(b.name);
    if (sort === 'rating') return b.rating - a.rating;
    return 0;
  });
}

export default function ShopPage() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState('featured');
  const [inStockOnly, setInStockOnly] = useState(false);

  const activePet = params.get('pet') ?? '';
  const activeCategory = params.get('category') ?? '';
  const activeBrand = params.get('brand') ?? '';
  const searchQuery = params.get('search') ?? '';

  const setFilter = (key: string, value: string) => {
    const p = new URLSearchParams(params);
    if (value) p.set(key, value);
    else p.delete(key);
    setParams(p);
  };

  const clearAll = () => {
    setParams(new URLSearchParams());
    setInStockOnly(false);
  };

  const filtered = useMemo(() => {
    let list = PRODUCTS;
    if (activePet) list = list.filter(p => p.pet === activePet);
    if (activeCategory) list = list.filter(p => p.category === activeCategory);
    if (activeBrand) list = list.filter(p => p.brand === activeBrand);
    if (inStockOnly) list = list.filter(p => p.inStock);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    return sortProducts(list, sort);
  }, [activePet, activeCategory, activeBrand, inStockOnly, searchQuery, sort]);

  const hasFilters = Boolean(activePet || activeCategory || activeBrand || searchQuery || inStockOnly);

  const activePetLabel = PET_CATEGORIES.find(c => c.id === activePet)?.label;
  const activeCategoryLabel = PRODUCT_CATEGORIES.find(c => c.id === activeCategory)?.label;

  const crumbs = [
    { label: 'Home', href: '/' },
    { label: 'Shop', href: '/shop' },
    ...(activePetLabel ? [{ label: activePetLabel }] : []),
    ...(activeCategoryLabel ? [{ label: activeCategoryLabel }] : []),
  ];

  return (
    <main id="main-content" className="shop-page page-content">
      <div className="container">
        <div className="shop-header">
          <Breadcrumb crumbs={crumbs} />
          <div className="shop-header__row">
            <div>
              <h1 className="shop-heading">
                {searchQuery
                  ? `Results for "${searchQuery}"`
                  : activePetLabel
                    ? `${activePetLabel} Products`
                    : activeCategoryLabel
                      ? activeCategoryLabel
                      : 'All Pet Products'}
              </h1>
              <p className="shop-count">
                {filtered.length} product{filtered.length !== 1 ? 's' : ''} found
              </p>
            </div>
            <div className="shop-controls">
              <button
                className="filter-toggle-btn"
                onClick={() => setFiltersOpen(o => !o)}
                aria-expanded={filtersOpen}
                aria-controls="shop-filters"
              >
                <SlidersHorizontal size={16} aria-hidden="true" />
                Filters
              </button>
              <div className="sort-select-wrap">
                <label htmlFor="sort-select" className="sr-only">Sort by</label>
                <ChevronDown size={14} className="sort-icon" aria-hidden="true" />
                <select
                  id="sort-select"
                  className="sort-select"
                  value={sort}
                  onChange={e => setSort(e.target.value)}
                >
                  {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {hasFilters && (
            <div className="active-filters" role="list" aria-label="Active filters">
              {activePet && (
                <button className="filter-chip" onClick={() => setFilter('pet', '')} role="listitem">
                  {PET_CATEGORIES.find(c => c.id === activePet)?.emoji} {activePetLabel}
                  <X size={12} aria-label={`Remove ${activePetLabel} filter`} />
                </button>
              )}
              {activeCategory && (
                <button className="filter-chip" onClick={() => setFilter('category', '')} role="listitem">
                  {activeCategoryLabel}
                  <X size={12} />
                </button>
              )}
              {activeBrand && (
                <button className="filter-chip" onClick={() => setFilter('brand', '')} role="listitem">
                  {activeBrand}
                  <X size={12} />
                </button>
              )}
              {inStockOnly && (
                <button className="filter-chip" onClick={() => setInStockOnly(false)} role="listitem">
                  In stock only
                  <X size={12} />
                </button>
              )}
              {searchQuery && (
                <button className="filter-chip" onClick={() => setFilter('search', '')} role="listitem">
                  "{searchQuery}"
                  <X size={12} />
                </button>
              )}
              <button className="clear-all-btn" onClick={clearAll}>Clear all</button>
            </div>
          )}
        </div>

        <div className="shop-layout">
          {/* Sidebar filters */}
          <aside
            id="shop-filters"
            className={`shop-sidebar${filtersOpen ? ' shop-sidebar--open' : ''}`}
            aria-label="Product filters"
          >
            <div className="sidebar__mobile-head">
              <span className="sidebar__mobile-title">Filters</span>
              <button
                type="button"
                className="sidebar__mobile-close"
                onClick={() => setFiltersOpen(false)}
                aria-label="Close filters"
              >
                <X size={18} />
              </button>
            </div>

            <div className="sidebar__section">
              <label className="sidebar__checkbox">
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={e => setInStockOnly(e.target.checked)}
                />
                <span>In stock only</span>
              </label>
            </div>

            <div className="sidebar__section">
              <h2 className="sidebar__heading">Shop by Pet</h2>
              <ul className="sidebar__list">
                <li>
                  <button
                    className={`sidebar__item${!activePet ? ' sidebar__item--active' : ''}`}
                    onClick={() => { setFilter('pet', ''); setFiltersOpen(false); }}
                  >
                    All Pets
                    <span className="sidebar__count">{PRODUCTS.length}</span>
                  </button>
                </li>
                {PET_CATEGORIES.map(c => (
                  <li key={c.id}>
                    <button
                      className={`sidebar__item${activePet === c.id ? ' sidebar__item--active' : ''}`}
                      onClick={() => { setFilter('pet', c.id); setFiltersOpen(false); }}
                    >
                      <span>{c.emoji} {c.label}</span>
                      <span className="sidebar__count">{PRODUCTS.filter(p => p.pet === c.id).length}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar__section">
              <h2 className="sidebar__heading">Category</h2>
              <ul className="sidebar__list">
                <li>
                  <button
                    className={`sidebar__item${!activeCategory ? ' sidebar__item--active' : ''}`}
                    onClick={() => { setFilter('category', ''); setFiltersOpen(false); }}
                  >
                    All Categories
                  </button>
                </li>
                {PRODUCT_CATEGORIES.map(c => (
                  <li key={c.id}>
                    <button
                      className={`sidebar__item${activeCategory === c.id ? ' sidebar__item--active' : ''}`}
                      onClick={() => { setFilter('category', c.id); setFiltersOpen(false); }}
                    >
                      <span>{c.icon} {c.label}</span>
                      <span className="sidebar__count">
                        {PRODUCTS.filter(p => p.category === c.id && (!activePet || p.pet === activePet)).length}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar__section">
              <h2 className="sidebar__heading">Brand</h2>
              <ul className="sidebar__list">
                {BRANDS.map(b => (
                  <li key={b}>
                    <button
                      className={`sidebar__item${activeBrand === b ? ' sidebar__item--active' : ''}`}
                      onClick={() => { setFilter('brand', activeBrand === b ? '' : b); setFiltersOpen(false); }}
                    >
                      {b}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar__mobile-foot">
              <button
                type="button"
                className="btn btn--primary btn--md btn--full"
                onClick={() => setFiltersOpen(false)}
              >
                Show {filtered.length} product{filtered.length !== 1 ? 's' : ''}
              </button>
            </div>
          </aside>

          {/* Product grid */}
          <div className="shop-products">
            {filtered.length === 0 ? (
              <EmptyState
                icon="🔍"
                title="No products found"
                description={
                  hasFilters
                    ? 'Try adjusting your filters or search term.'
                    : 'No products available yet. Check back soon!'
                }
                action={
                  hasFilters ? (
                    <button className="btn btn--primary btn--md" onClick={clearAll}>Clear all filters</button>
                  ) : (
                    <Link to="/" className="btn btn--outline btn--md">Back to Home</Link>
                  )
                }
              />
            ) : (
              <div className="products-grid-shop">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>

        {/* Mobile filters overlay */}
        {filtersOpen && (
          <div
            className="filters-overlay"
            onClick={() => setFiltersOpen(false)}
            aria-hidden="true"
          />
        )}
      </div>
    </main>
  );
}
