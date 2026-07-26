import ProductCard from './ProductCard.jsx';
import './ProductRail.css';

export default function ProductRail({ title, subtitle, products }) {
  if (!products.length) return null;

  return (
    <section className="product-rail">
      <div className="container">
        <div className="rail-heading">
          <h2>{title}</h2>
          {subtitle && <p>{subtitle}</p>}
        </div>
        <div className="scroll-x">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
