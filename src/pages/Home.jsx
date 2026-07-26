import { useEffect, useMemo, useState } from 'react';
import Hero from '../components/Hero.jsx';
import CategoryNav from '../components/CategoryNav.jsx';
import ProductRail from '../components/ProductRail.jsx';
import ProductCard from '../components/ProductCard.jsx';
import { fetchProducts, getCategoryList } from '../utils/api.js';
import { readJSON, KEYS } from '../utils/storage.js';
import './Home.css';

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = readJSON(KEYS.CATEGORIES, getCategoryList());

  useEffect(() => {
    let alive = true;
    fetchProducts()
      .then((data) => { if (alive) setProducts(data); })
      .catch((err) => { if (alive) setError(err.message); })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, []);

  const trending = useMemo(() => (
    [...products].sort((a, b) => b.rating * b.ratingCount - a.rating * a.ratingCount).slice(0, 5)
  ), [products]);

  const byCategory = useMemo(() => {
    const map = {};
    categories.forEach((c) => { map[c.key] = products.filter((p) => p.categoryKey === c.key); });
    return map;
  }, [products, categories]);

  const visibleProducts = activeCategory === 'all' ? products : (byCategory[activeCategory] || []);

  return (
    <>
      <Hero />
      <CategoryNav categories={categories} active={activeCategory} onSelect={setActiveCategory} />

      <div className="container">
        {loading && (
          <div className="skeleton-row">
            {Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton" style={{ width: 190, height: 260 }} />)}
          </div>
        )}
        {error && <p className="error-note">Couldn't load products right now: {error}</p>}
      </div>

      {!loading && !error && activeCategory === 'all' && (
        <>
          <ProductRail title="Trending & best value" subtitle="Top rated picks across the store" products={trending} />
          {categories.map((c) => (
            byCategory[c.key]?.length > 0 && (
              <ProductRail
                key={c.key}
                title={`${c.icon} ${c.label}`}
                products={byCategory[c.key]}
              />
            )
          ))}
        </>
      )}

      {!loading && !error && activeCategory !== 'all' && (
        <section className="product-grid-section container">
          <h2 className="grid-heading">{categories.find((c) => c.key === activeCategory)?.label}</h2>
          {visibleProducts.length === 0 ? (
            <p className="empty-note">No products in this category yet — check back soon.</p>
          ) : (
            <div className="product-grid">
              {visibleProducts.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </section>
      )}
    </>
  );
}
