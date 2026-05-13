import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";
import { Link } from "react-router"; 
import "./Herosection.css";

export default function Herosection() {
  return (
    <section className="hero-section">
      <div className="container">
        <Swiper
          modules={[Navigation, Autoplay]}
          navigation
          loop={true}
          spaceBetween={20}
          autoplay={{
            delay: 4000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            0: { slidesPerView: 1 },
            576: { slidesPerView: 1 },
            992: { slidesPerView: 1 },
          }}
        >
          {/* 🟢 Card 1 MEN */}
          <SwiperSlide>
            <div className="hero-card d-flex align-items-center p-4 shadow">
              <div className="hero-overlay"></div>
              <div className="hero-content glass-effect">
                <span className="badge-new">🌟 New Collection 2026</span>
                <h5 className="text-uppercase mt-3">Lifestyle Collection</h5>
                <h1 className="fw-bold hero-title">MEN</h1>
                <h3 className="hero-subtitle">
                  SALE UP TO <span className="percent">30% OFF</span>
                </h3>
                <p className="hero-desc">Get Free Shipping on orders over $99.00. Discover the latest trends today.</p>

                <div className="hero-actions">
                  <Link to="/shop/men" className="btn btn-light fw-bold text-decoration-none px-4 py-2 me-3">
                    SHOP NOW
                  </Link>
                  <Link to="/shop" className="btn btn-outline-light fw-bold text-decoration-none px-4 py-2">
                    EXPLORE
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>

          {/* 🟣 Card 2 WOMEN */}
          <SwiperSlide>
            <div className="hero-card2 d-flex align-items-center p-4 shadow">
              <div className="hero-overlay"></div>
              <div className="hero-content glass-effect">
                <span className="badge-new">✨ Trending Now</span>
                <h5 className="text-uppercase mt-3">Lifestyle Collection</h5>
                <h1 className="fw-bold hero-title">WOMEN</h1>
                <h3 className="hero-subtitle">
                  SALE UP TO <span className="percent">30% OFF</span>
                </h3>
                <p className="hero-desc">Elevate your style with our premium collection. Free shipping over $99.00.</p>

                <div className="hero-actions">
                  <Link to="/shop/women" className="btn btn-light fw-bold text-decoration-none px-4 py-2 me-3">
                    SHOP NOW
                  </Link>
                  <Link to="/shop" className="btn btn-outline-light fw-bold text-decoration-none px-4 py-2">
                    EXPLORE
                  </Link>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
