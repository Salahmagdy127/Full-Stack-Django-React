import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./AdminDashboard.css";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user.is_staff) {
      navigate("/login");
    } else {
      const savedComplaints = JSON.parse(localStorage.getItem('complaints') || '[]');
      setComplaints(savedComplaints);
    }
  }, [navigate]);

  const resolveComplaint = (id) => {
    const updated = complaints.map(c => c.id === id ? {...c, status: 'resolved'} : c);
    setComplaints(updated);
    localStorage.setItem('complaints', JSON.stringify(updated));
    toast.success("Complaint marked as resolved!");
  };

  return (
    <div className="admin-container">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">Stera Admin</h2>
        <nav className="admin-nav">
          <button onClick={() => navigate("/admin")}>
            <i className="fa-solid fa-box"></i> Products
          </button>
          <button onClick={() => navigate("/admin")}>
            <i className="fa-solid fa-cart-arrow-down"></i> Order Requests
          </button>
          <button className="active">
            <i className="fa-solid fa-envelope"></i> Complaints
          </button>
          <button className="logout-btn" onClick={() => { localStorage.removeItem("user"); navigate("/login"); }}>
            <i className="fa-solid fa-right-from-bracket"></i> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="admin-main">
        <section className="admin-section">
          <div className="section-header">
            <h3>User Complaints & Messages</h3>
          </div>
          
          <div className="complaints-list">
            {complaints.length === 0 ? (
              <p style={{textAlign: 'center', color: '#888', marginTop: '20px', fontSize: '1.2rem'}}>No complaints or messages yet.</p>
            ) : (
              complaints.slice().reverse().map(c => (
                <div key={c.id} className={`complaint-card ${c.status === 'resolved' ? 'resolved' : ''}`}>
                  <div className="complaint-header">
                    <span className="complaint-email"><i className="fa-solid fa-user"></i> {c.email}</span>
                    <span className="complaint-date">{c.date}</span>
                  </div>
                  <div style={{display: 'flex', gap: '20px', marginBottom: '15px', padding: '10px', background: '#f8f9fa', borderRadius: '5px'}}>
                    <div><strong><i className="fa-solid fa-phone"></i> Phone:</strong> {c.phone || "N/A"}</div>
                    <div><strong><i className="fa-solid fa-hashtag"></i> Order ID:</strong> {c.orderId || "N/A"}</div>
                  </div>
                  <div className="complaint-body">
                    <strong>Complaint Details:</strong>
                    <p style={{marginTop: "5px"}}>{c.message}</p>
                  </div>
                  {c.status !== 'resolved' ? (
                    <button className="resolve-btn" onClick={() => resolveComplaint(c.id)}>
                      <i className="fa-solid fa-check"></i> Mark Resolved
                    </button>
                  ) : (
                    <span style={{color: '#28a745', fontWeight: 'bold', display: 'inline-block', marginTop: '10px'}}>
                      <i className="fa-solid fa-check-double"></i> Resolved
                    </span>
                  )}
                </div>
              ))
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
