import "./CategoryFilter.css";

function CategoryFilter() {
  return (
    <div className="category-filter">
      <select>
        <option>All Categories</option>
        <option>Electronics</option>
        <option>Jewelry</option>
        <option>Men's Clothing</option>
        <option>Women's Clothing</option>
      </select>
    </div>
  );
}

export default CategoryFilter;