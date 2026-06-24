import { useState, useEffect } from "react";

import "./Home.css";
import Navbar from "../components/Navbar/Navbar";
import SearchBar from "../components/SearchBar/SearchBar";
import CategoryFilter from "../components/CategoryFilter/CategoryFilter";
import ProductCard from "../components/ProductCard/ProductCard";
import Footer from "../components/Footer/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((data) => {
      console.log("API DATA:", data); // 👈 check karo
      setProducts(data);
      setloading(false);
    })
    .catch((error) => {
      console.log("API ERROR:", error);
      setloading(false);
    });
}, []);

const filteredProducts = products.filter((item) =>
  item.title.toLowerCase().includes(search.toLowerCase())
);
   
  return (
    <>
      <Navbar />

      <div className="Hassan">
        <div className="filters">
          <SearchBar search={search} setSearch={setSearch} />
          <CategoryFilter />
        </div>
      </div>

 {loading ? (
        <h2>⏳ Loading products...</h2>
      ):(
      <div className="product-grid">
        {filteredProducts.map((item) => (
  <ProductCard
    key={item.id}
    id={item.id}
    image={item.image}
    title={item.title}
    description={item.description}
    price={item.price}
  />
))}
      </div>
      )}
      <Footer />
    </>
  );
}

export default Home;