import React, { useState, useEffect } from "react"; // ضفنا useEffect
import { useNavigate } from "react-router-dom"; 
import { toast } from "react-toastify"; 
import "./Cart.css";
export default function Cart() {
  // بنخلي الـ initial state هي الداتا اللي في الـ localStorage
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  const navigate = useNavigate();

  // أي تغيير في السلة بنحفظه فوراً في الـ localStorage عشان ميتسحش
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/200";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  const removeFromCart = (id) => {
    const updatedCart = cartItems.filter(item => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart)); // حدث الستورج
    window.dispatchEvent(new Event("cartUpdated")); // بلغ الهيدر
    toast.info("Item removed");
  };

  const increaseQuantity = (item) => {
    const updatedCart = cartItems.map(i => 
      i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
    );
    setCartItems(updatedCart);
    
    // الزتونة: بلغ الهيدر إن العدد زاد
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const decreaseQuantity = (item) => {
    const updatedCart = cartItems.map(i => 
      i.id === item.id && i.quantity > 1 ? { ...i, quantity: i.quantity - 1 } : i
    );
    setCartItems(updatedCart);

    // الزتونة: بلغ الهيدر إن العدد نقص
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const totalPrice = cartItems
    .reduce((total, item) => total + item.price * item.quantity, 0)
    .toFixed(2);

  const handleProceed = () => {
    if (cartItems.length > 0) {
      navigate("/checkout"); // صلحنا حرف الـ e هنا
    } else {
      toast.warning("Your cart is empty!");
    }
  };

  // ... باقي الـ return بتاعك زي ما هو بالظبط ...
  return (
    <div className="cart-container">
      <h2 className="cart-title">Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <button onClick={() => navigate("/shop")} className="shop-now-btn">Shop Now</button>
        </div>
      ) : (
        <div className="cart-content">
          {/* List of Items */}
          <div className="cart-items-list">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item-card">
                <div className="item-info">
                  <img src={getImageUrl(item.image || item.thumbnail)} alt={item.name} className="item-img" />
                  <div className="item-details">
                    <h5>{item.name}</h5>
                    <p>{item.price} EGP</p>
                  </div>
                </div>

                <div className="item-controls">
                  <div className="quantity-controls">
                    <button onClick={() => decreaseQuantity(item)} className="qty-btn">-</button>
                    <span className="qty-num">{item.quantity}</span>
                    <button onClick={() => increaseQuantity(item)} className="qty-btn">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div className="cart-summary">
            <div className="summary-card">
              <h5>Order Summary</h5>
              <ul className="summary-list">
                {cartItems.map((item) => (
                  <li key={item.id} className="summary-item">
                    <span>{item.name} x{item.quantity}</span>
                    <span>{(item.price * item.quantity).toFixed(2)} EGP</span>
                  </li>
                ))}
              </ul>
              <div className="total-section">
                <h4>Total: {totalPrice} EGP</h4>
              </div>
              <button className="checkout-btn" onClick={handleProceed}>
                Proceed to Checkout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}