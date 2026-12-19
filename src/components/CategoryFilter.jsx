export default function CategoryFilter({ categories, selectedCategory, onSelect }) {
  return (
    <div className="category-list" aria-label="Filter products by category">
      <button className={`category-chip ${selectedCategory === "all" ? "selected" : ""}`} onClick={() => onSelect("all")}>All products</button>
      {categories.map((category) => (
        <button
          key={category}
          className={`category-chip ${selectedCategory === category ? "selected" : ""}`}
          onClick={() => onSelect(category)}
        >
          {category.replaceAll("-", " ")}
        </button>
      ))}
    </div>
  );
}