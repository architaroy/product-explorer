import { useEffect, useMemo, useState } from "react";
import { SlidersHorizontal, RotateCcw, PackageOpen } from "lucide-react";
import ProductCard from "../components/ProductCard";
import CategoryFilter from "../components/CategoryFilter";
import useDebounce from "../hooks/useDebounce";

const API_URL = "https://dummyjson.com/products?limit=194";

export default function Products({ search }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const debouncedSearch = useDebounce(search, 500);

  const loadProducts = async (signal) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API_URL, { signal });
      if (!response.ok) throw new Error(`Request failed (${response.status})`);
      const data = await response.json();
      setProducts(data.products ?? []);
    } catch (err) {
      if (err.name !== "AbortError") setError("We couldn’t load the collection. Check your connection and try again.");
    } finally {
      if (!signal.aborted) setLoading(false);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    loadProducts(controller.signal);
    return () => controller.abort();
  }, []);

  const categories = useMemo(
    () => [...new Set(products.map((product) => product.category))].sort(),
    [products]
  );

  const visibleProducts = useMemo(() => {
    const query = debouncedSearch.trim().toLowerCase();
    const result = products.filter((product) => {
      const matchesTitle = product.title.toLowerCase().includes(query);
      const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
      return matchesTitle && matchesCategory;
    });

    if (sortBy === "price-low") result.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") result.sort((a, b) => b.price - a.price);
    if (sortBy === "title") result.sort((a, b) => a.title.localeCompare(b.title));
    return result;
  }, [products, debouncedSearch, selectedCategory, sortBy]);

  return (
    <section className="products-section" id="products">
      <div className="section-topline"><span>THE COLLECTION</span><span>01 — DISCOVER</span></div>
      <div className="products-heading">
        <div>
          <p className="eyebrow">A WORLD OF GOOD THINGS</p>
          <h2>Explore the <em>edit.</em></h2>
          <p className="section-description">The useful, the beautiful, and everything in between.</p>
        </div>
        <div className="product-count"><b>{loading ? "—" : visibleProducts.length}</b><span>items to explore</span></div>
      </div>

      <div className="filter-toolbar">
        <div className="filter-label"><SlidersHorizontal size={16} /> FILTER BY</div>
        <CategoryFilter categories={categories} selectedCategory={selectedCategory} onSelect={setSelectedCategory} />
        <label className="sort-control">
          <span>Sort:</span>
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} aria-label="Sort products">
            <option value="featured">Featured</option>
            <option value="price-low">Price: low to high</option>
            <option value="price-high">Price: high to low</option>
            <option value="title">Name: A to Z</option>
          </select>
        </label>
      </div>

      {loading && (
        <div className="status-panel" role="status">
          <div className="loader" />
          <h3>Gathering the good finds...</h3>
          <p>Loading the collection for you.</p>
        </div>
      )}

      {!loading && error && (
        <div className="status-panel error-panel" role="alert">
          <PackageOpen size={34} />
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button className="secondary-button" onClick={() => {
            const controller = new AbortController();
            loadProducts(controller.signal);
          }}><RotateCcw size={15} /> Try again</button>
        </div>
      )}

      {!loading && !error && visibleProducts.length === 0 && (
        <div className="status-panel">
          <PackageOpen size={34} />
          <h3>No matches just yet</h3>
          <p>Try another search term or choose a different category.</p>
        </div>
      )}

      {!loading && !error && visibleProducts.length > 0 && (
        <div className="product-grid">
          {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      )}

      <div className="collection-footnote"><span>✳</span> Keep exploring. Your next favourite might be here.</div>
    </section>
  );
}