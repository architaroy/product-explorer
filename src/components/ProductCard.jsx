import { Star, ArrowUpRight } from "lucide-react";

export default function ProductCard({ product, index }) {
  return (
    <article className="product-card" style={{ "--card-index": index }}>
      <div className="product-image-wrap">
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        {product.discountPercentage > 10 && <span className="discount-badge">-{Math.round(product.discountPercentage)}%</span>}
        <span className="image-index">{String(index + 1).padStart(2, "0")}</span>
      </div>
      <div className="product-details">
        <div className="product-category">{product.category.replaceAll("-", " ")}</div>
        <h3>{product.title}</h3>
        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <span className="rating"><Star size={13} fill="currentColor" /> {product.rating.toFixed(1)}</span>
        </div>
      </div>
    </article>
  );
}