import { Link } from "react-router-dom"; 
import { toast } from "react-toastify";
import "./Productscard.css";

export default function Productscard({ product }) {
  // const navigate = useNavigate(); // دي مش بتأثر على الديزاين

const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const productIndex = existingCart.findIndex((item) => item.id === product.id);

    if (productIndex > -1) {
      existingCart[productIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    
    // الزتونة: بنبعت إشارة لكل المكونات إن السلة اتحدثت
    window.dispatchEvent(new Event("cartUpdated"));
    
    toast.success(`${product.name} added to cart!`);
  };
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/200";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  return (
    // تأكد إن الـ className دي هي اللي في ملف الـ CSS عندك بالظبط
    <div className="product-card"> 
      <div className="product-image-container">
        <img
          src={getImageUrl(product.image || product.thumbnail)}
          alt={product.name}
          className="product-img"
        />
      </div>

      <div className="product-body">
        <h5 className="product-title" title={product.name}>
          {product.name}
        </h5>
        <p className="product-description" title={product.description}>
          {product.description}
        </p>
        <p className="product-price">{product.price} EGP</p>

        <div className="product-actions">
          {/* الـ Link ده عشان يروح لصفحة التفاصيل */}
          <Link to={`/singleproduct/${product.id}`} className="details-btn">
            Details
          </Link>

          {/* الزرار ده هو اللي فيه الشغل كله */}
          <button onClick={() => addToCart(product)} className="cart-btn">
            <i className="fa-solid fa-cart-shopping"></i>
          </button>
        </div>
      </div>
    </div>
  );
}