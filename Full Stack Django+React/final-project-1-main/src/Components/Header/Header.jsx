import { useState, useEffect } from "react"; // ضفنا useEffect
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Header.css";

export default function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // const [user, setUser] = useState(null);
  // 1. حالة لحفظ عدد المنتجات في السلة
  const [cartCount, setCartCount] = useState(0);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/30";
    if (imagePath.startsWith("http")) return imagePath;
    return `http://127.0.0.1:8000${imagePath}`;
  };

  // 2. فانكشن لحساب العدد من الـ localStorage
  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const total = cart.reduce((acc, item) => acc + item.quantity, 0);
    setCartCount(total);
  };

  useEffect(() => {
    updateCartCount(); // احسب العدد أول ما الصفحة تفتح

    // اسمع للإشارة اللي جاية من صفحة المنتجات
    window.addEventListener("cartUpdated", updateCartCount);

    // Fetch products once for autocomplete
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://127.0.0.1:8000/api/products/");
        const data = await response.json();
        setAllProducts(data);
      } catch (error) {
        console.error("Failed to fetch products for search");
      }
    };
    fetchProducts();
    
    return () => window.removeEventListener("cartUpdated", updateCartCount);
  }, []);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    if (value.trim()) {
      const filtered = allProducts.filter(p => 
        p.name.toLowerCase().includes(value.toLowerCase().trim())
      );
      setFilteredProducts(filtered);
      setShowDropdown(true);
    } else {
      setShowDropdown(false);
    }
  };

  const handleSelectProduct = (id) => {
    navigate(`/singleproduct/${id}`);
    setSearchQuery("");
    setShowDropdown(false);
  };

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    try {
      const foundProduct = allProducts.find(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
      );

      if (foundProduct) {
        navigate(`/singleproduct/${foundProduct.id}`);
        setSearchQuery("");
        setShowDropdown(false);
      } else {
        toast.warning("Product not found!");
      }
    } catch (error) {
      toast.error("Error searching for product");
    }
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Shop", path: "/shop" },
    { name: "Contact", path: "/contact" },
    { name: "About", path: "/about" },
  ];;

  return (
    <>
      <header className="main-header glass-header">
        <h1 className="logo-brand">Stera.</h1>

        <nav className="desktop-nav">
          <ul className="nav-list">
            {navLinks.map((link, i) => (
              <li key={i}>
                <Link className="nav-link" to={link.path}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          {/* Search */}
          <div className="search-container" style={{ position: 'relative' }}>
            <div className="search-wrapper">
              <i className="fa-solid fa-magnifying-glass search-icon" onClick={handleSearch} style={{cursor: "pointer"}}></i>
              <input 
                type="search" 
                placeholder="Search products..." 
                className="search-input-premium"
                value={searchQuery}
                onChange={handleInputChange}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSearch();
                }}
                onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
                onFocus={() => {
                  if (searchQuery.trim()) setShowDropdown(true);
                }}
              />
            </div>
            
            {/* Autocomplete Dropdown */}
            {showDropdown && filteredProducts.length > 0 && (
              <ul className="autocomplete-dropdown" style={{
                position: 'absolute',
                top: '100%',
                left: 0,
                right: 0,
                backgroundColor: 'white',
                border: '1px solid #ccc',
                borderRadius: '4px',
                listStyle: 'none',
                padding: '0',
                margin: '5px 0 0 0',
                maxHeight: '250px',
                overflowY: 'auto',
                zIndex: 1000,
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}>
                {filteredProducts.map(p => (
                  <li 
                    key={p.id} 
                    onClick={() => handleSelectProduct(p.id)}
                    style={{
                      padding: '10px',
                      cursor: 'pointer',
                      borderBottom: '1px solid #eee',
                      color: '#333',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                      transition: 'background 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5f5f5'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                  >
                    <img src={getImageUrl(p.image || p.thumbnail)} alt={p.name} style={{width: '35px', height: '35px', objectFit: 'cover', borderRadius: '4px'}} />
                    <span style={{fontWeight: '500'}}>{p.name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

        <div className="cart-wrapper">
            <Link to="/cart">
              <i className="fa-solid fa-cart-shopping cart-icon"></i>
              {/* الرقم بيظهر هنا ديناميكياً */}
              {cartCount > 0 && (
                <span className="cart-badge">{cartCount}</span>
              )}
            </Link>
          </div>
{/* 
          <div className="user-section">
            <Link to="/login">
              <i className="fa-solid fa-user user-icon"></i>
            </Link>
             <span className="user-name"></span>
          </div> */}
        </div>

        {/* Mobile Menu Icon */}
        <i
          className="fa-solid fa-bars mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        ></i>

        {/* Mobile Sidebar */}
        <div className={`mobile-sidebar ${menuOpen ? "open" : ""}`}>
          <ul className="mobile-nav-list">
            {navLinks.map((link, i) => (
              <li key={i} className="mobile-nav-item">
                <Link to={link.path} onClick={() => setMenuOpen(false)}>
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Overlay */}
        {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}
      </header>

      <div className="header-spacer"></div>
    </>
  );
}