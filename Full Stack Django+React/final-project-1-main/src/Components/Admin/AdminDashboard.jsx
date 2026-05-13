import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./AdminDashboard.css";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("products");
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null); // للـ Popup
  const navigate = useNavigate();

  // جلب البيانات من السيرفر
  const fetchData = async () => {
    try {
      // جلب المنتجات
      const prodRes = await fetch("http://127.0.0.1:8000/api/products/");
      const prodData = await prodRes.json();
      setProducts(prodData);

      // جلب الأوردرات
      const orderRes = await fetch("http://127.0.0.1:8000/api/orders/");
      const orderData = await orderRes.json();
      setOrders(orderData);
    } catch (error) {
      toast.error("Error fetching dashboard data");
    }
  };

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.is_staff) {
      navigate("/login");
    } else {
      fetchData();
    }
  }, [navigate]);

  // دالة لمسح منتج
  const deleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const res = await fetch(`http://127.0.0.1:8000/api/products/delete/${id}/`, { method: 'DELETE' });
        if (res.ok) {
          toast.success("Product deleted");
          fetchData(); // تحديث القائمة
        }
      } catch (error) {
        toast.error("Delete failed");
      }
    }
  };

  const markOrderDone = async (id) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/orders/${id}/deliver/`, { method: 'PUT' });
      if (res.ok) {
        toast.success("Order marked as done!");
        fetchData();
      }
    } catch (error) {
      toast.error("Failed to update order");
    }
  };

  const pendingOrders = orders.filter(o => !o.is_delivered);
  const historyOrders = orders.filter(o => o.is_delivered);

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">Stera Admin</h2>
        <nav className="admin-nav">
          <button className={activeTab === "products" ? "active" : ""} onClick={() => setActiveTab("products")}>
            <i className="fa-solid fa-box"></i> Products
          </button>
          <button className={activeTab === "orders" ? "active" : ""} onClick={() => setActiveTab("orders")}>
            <i className="fa-solid fa-cart-arrow-down"></i> Order Requests
          </button>
          <button onClick={() => navigate("/admin/complaints")}>
            <i className="fa-solid fa-envelope"></i> Complaints
          </button>
          <button className="logout-btn" onClick={() => { localStorage.removeItem("user"); navigate("/login"); }}>
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        {activeTab === "products" ? (
          <section className="admin-section">
            <div className="section-header">
              <h3>Manage Products</h3>
              {/* هنا ممكن تفتح لينك لصفحة إضافة منتج */}
              <button className="add-btn" onClick={() => navigate("/addproduct")}>+ Add New Product</button>
            </div>
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id}>
                    <td><img src={`http://127.0.0.1:8000${p.image}`} width="50" alt="" /></td>
                    <td>{p.name}</td>
                    <td>{p.price} EGP</td>
                    <td>
                      <button className="delete-icon" onClick={() => deleteProduct(p.id)}><i className="fa-solid fa-trash"></i></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        ) : (
          <section className="admin-section">
            <div className="section-header">
              <h3>Pending Order Requests</h3>
            </div>
            <table className="admin-table mb-5">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Phone</th>
                  <th>Total</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {pendingOrders.map((o) => (
                  <tr key={o.id}>
                    <td>#ORD-{o.id}</td>
                    <td><strong>{o.full_name}</strong></td>
                    <td>{o.phone}</td>
                    <td>{o.total_price} EGP</td>
                    <td>
                      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <button className="view-btn" onClick={() => markOrderDone(o.id)}>Mark Done</button>
                        <i
                          className="fa-solid fa-eye"
                          style={{ cursor: 'pointer', color: '#007bff', fontSize: '1.2rem' }}
                          onClick={() => setSelectedOrder(o)}
                          title="View Details"
                        ></i>
                      </div>
                    </td>
                  </tr>
                ))}
                {pendingOrders.length === 0 && (
                  <tr><td colSpan="5" style={{ textAlign: "center" }}>No pending orders</td></tr>
                )}
              </tbody>
            </table>

            <div className="section-header">
              <h3>Order History (Done)</h3>
            </div>
            <table className="admin-table" style={{ opacity: 0.8 }}>
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {historyOrders.map((o) => (
                  <tr key={o.id}>
                    <td>#ORD-{o.id}</td>
                    <td><strong>{o.full_name}</strong></td>
                    <td>{o.total_price} EGP</td>
                    <td><span style={{ color: 'green', fontWeight: 'bold' }}><i className="fa-solid fa-check"></i> Done</span></td>
                  </tr>
                ))}
                {historyOrders.length === 0 && (
                  <tr><td colSpan="4" style={{ textAlign: "center" }}>No completed orders yet</td></tr>
                )}
              </tbody>
            </table>
          </section>
        )}
      </main>
    </div>
  );
}