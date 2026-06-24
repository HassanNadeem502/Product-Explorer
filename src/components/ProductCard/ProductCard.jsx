import "./ProductCard.css";
import { useNavigate } from "react-router-dom";


function ProductCard({ id, image, title, description, price }) {
     const navigate = useNavigate();

  return (
    <div className="product-card"
     onClick={() => navigate(`/product/${id}`)}
      style={{ cursor: "pointer" }}
      >
      <img src={image} alt={title} />

      <h3>{title}</h3>

      <p>{description}</p>

      <p className="price">$ {price}</p>

      <button>View Details</button>
    </div>
  );
}

export default ProductCard;