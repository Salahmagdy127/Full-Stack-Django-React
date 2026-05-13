import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { toast } from "react-toastify";
import "./Singleproduct.css";

export default function Singleproduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/400";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const productIndex = existingCart.findIndex((item) => item.id === product.id);

    if (productIndex > -1) {
      existingCart[productIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("cartUpdated"));
    toast.success(`${product.name} added to cart!`);
  };

  useEffect(() => {
    fetch(`http://127.0.0.1:8000/api/products/${id}/`)
      .then((res) => {
        if (!res.ok) throw new Error("Product not found");
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="custom-spinner"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="error-container">
        <h4>Product not found</h4>
        <button onClick={() => navigate("/")} className="back-btn">Back to Home</button>
      </div>
    );
  }

  return (
    <div className="single-product-container">
      <div className="product-detail-card">
        {/* الجزء الخاص بالصورة */}
        <div className="product-visuals">
          <img
            src={getImageUrl(product.image)}
            alt={product.name}
            className="main-detail-img"
          />
        </div>

        {/* الجزء الخاص بالبيانات */}
        <div className="product-info-content">
          <span className="category-tag">{product.category}</span>
          <h2 className="product-full-title">{product.name}</h2>
          <p className="product-brand">Brand: <span>Stera</span></p>

          <div className="price-tag">{product.price} EGP</div>

          <p className="detail-description">{product.description}</p>

          <div className="stock-info">
            <span className={`status-dot ${product.stock > 0 ? "in-stock" : "out-of-stock"}`}></span>
            {product.stock > 0 ? `${product.stock} items left in stock` : "Out of Stock"}
          </div>

          <div className="action-area">
            <button className="add-to-cart-big" onClick={() => addToCart(product)}>
              <i className="fa-solid fa-cart-plus"></i> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}