import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Herosection from "../../Components/Herosection/Herosection";
import "./Home.css";

export default function Home() {
  const features = [
    {
      icon: "fa-van-shuttle",
      title: "Fast Delivery",
      desc: "Start from $10",
    },
    {
      icon: "fa-star",
      title: "Money Guarantee",
      desc: "7 Days Back",
    },
    {
      icon: "fa-clock",
      title: "365 Days",
      desc: "For free return",
    },
    {
      icon: "fa-credit-card",
      title: "Payment",
      desc: "Secure system",
    },
  ];

  const [trendingProducts, setTrendingProducts] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/api/products/")
      .then(res => res.json())
      .then(data => {
        // ناخد أول 4 منتجات بس عشان نعرضهم في الرئيسية
        setTrendingProducts(data.slice(0, 4));
      })
      .catch(err => console.log(err));
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/300";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  return (
    <div className="home-page">
      <Herosection />

      <section className="features-section">
        <div className="custom-container">
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">
                  <i className={`fa-solid ${feature.icon}`}></i>
                </div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-desc">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Products Section */}
      <section className="trending-section">
        <div className="custom-container">
          <div className="section-title text-center">
            <h2>🔥 Trending Now</h2>
            <p>Discover our most popular products this week</p>
          </div>
          
          <div className="trending-grid">
            {trendingProducts.map((product) => (
              <div key={product.id} className="trending-card">
                <div className="product-img-wrapper">
                  <img src={getImageUrl(product.image)} alt={product.name} />
                  <div className="product-badge">Top Rated</div>
                </div>
                <div className="trending-info">
                  <span className="trending-category">{product.category}</span>
                  <h4 className="trending-title">{product.name}</h4>
                  <div className="trending-price">{product.price} EGP</div>
                  <Link to={`/singleproduct/${product.id}`} className="view-details-btn">
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-5">
            <Link to="/shop" className="explore-more-btn">
              Explore All Products <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="custom-container">
          <div className="newsletter-content">
            <h2>Join Our Newsletter</h2>
            <p>Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Enter your email address" required />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}