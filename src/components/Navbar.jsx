import { Search, X, ShoppingBag } from "lucide-react";

export default function Navbar({ search, setSearch }) {
  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Northstar home">northstar<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
        </div>
        <label className="nav-search">
          <Search size={17} />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products..."
            aria-label="Search products by title"
          />
          {search && <button type="button" onClick={() => setSearch("")} aria-label="Clear search"><X size={16} /></button>}
        </label>
        <a className="bag-link" href="#products" aria-label="Browse products"><ShoppingBag size={19} /></a>
      </nav>
    </header>
  );
}