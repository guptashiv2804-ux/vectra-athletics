import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, ArrowUpRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import ProductCard from '../components/ProductCard';
import ProductModal from '../components/ProductModal';

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') || 'all';

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [inspectProduct, setInspectProduct] = useState(null);

  const handleCategoryChange = (nextCat) => {
    if (nextCat === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: nextCat });
    }
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      const matchesCat = category === 'all' || item.category === category;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.spec.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [category, query, sortBy]);

  return (
    <>
      <section className="page-banner">
        <div className="container">
          <span className="eyebrow eyebrow--dark">Shop Sportswear</span>
          <h1
            className="display-title"
            style={{ fontSize: 'clamp(2.8rem, 6vw, 4.6rem)', marginTop: '0.7rem' }}
          >
            All Athletic Gear
          </h1>
          <p className="section-lead" style={{ marginTop: '0.85rem' }}>
            Pick your size and color directly on any item, or click the eye icon for
            fabric details.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-toolbar">
            <div className="filter-tabs" role="tablist" aria-label="Product categories">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={category === cat.id}
                  className={`filter-tab ${category === cat.id ? 'is-active' : ''}`}
                  onClick={() => handleCategoryChange(cat.id)}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <label className="search-box">
                <Search size={16} color="var(--text-muted)" />
                <input
                  type="search"
                  placeholder="Search jerseys, GSM, shorts..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="Search products"
                />
              </label>

              <label
                className="search-box"
                style={{ minWidth: '185px', gap: '0.45rem' }}
              >
                <SlidersHorizontal size={15} color="var(--text-muted)" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                  style={{ border: 'none', outline: 'none', background: 'transparent', width: '100%' }}
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </label>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 1.5rem',
                borderRadius: 'var(--radius-xl)',
                border: '1px dashed var(--border-medium)',
                background: 'var(--bg-surface)',
              }}
            >
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.35rem' }}>
                No apparel matched “{query}”
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.45rem' }}>
                Try resetting filters or design a custom silhouette directly in our Studio.
              </p>
              <div style={{ marginTop: '1.25rem', display: 'flex', justifyContent: 'center', gap: '0.75rem' }}>
                <button
                  type="button"
                  className="btn btn-dark btn-sm"
                  onClick={() => {
                    setQuery('');
                    handleCategoryChange('all');
                  }}
                >
                  Reset Filters
                </button>
                <Link to="/custom-teamwear" className="btn btn-volt btn-sm">
                  Open Kit Studio
                  <ArrowUpRight size={15} />
                </Link>
              </div>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onInspect={(p) => setInspectProduct(p)}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {inspectProduct && (
        <ProductModal
          key={inspectProduct.id}
          product={inspectProduct}
          onClose={() => setInspectProduct(null)}
        />
      )}
    </>
  );
}
