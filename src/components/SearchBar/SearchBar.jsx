import { FiSearch } from "react-icons/fi";
import "./SearchBar.css";

function SearchBar({ search, setSearch }) {
  return (
    <div className="search-bar">
      <FiSearch className="search-icon" />

       <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    </div>
  );
}

export default SearchBar;