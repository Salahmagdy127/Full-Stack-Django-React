import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./AdminDashboard.css"; // بنستخدم نفس ملف الـ CSS عشان الـ Sidebar والروح الواحدة

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [category, setCategory] = useState("Men");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

// تجهيز البيانات كـ FormData لرفع الملفات
  const formData = new FormData();
  formData.append("name", name);
  formData.append("price", price);
  formData.append("description", description);
  formData.append("category", category); // اللي هي Men أو Women
  if (image) formData.append("image", image);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/products/add/", {
        method: "POST",
        body: formData, 
      });

      if (response.ok) {
        toast.success("Product Added Successfully! 🚀");
        navigate("/admin"); 
      } else {
        toast.error("Failed to add product");
      }
    } catch (error) {
      toast.error("Server Error!");
    }
  };

  return (
    <div className="admin-container">
      {/* Sidebar - ثابت معانا عشان الديزاين */}
      <aside className="admin-sidebar">
        <h2 className="admin-logo">Admin Panel</h2>
        <nav className="admin-nav">
          <button onClick={() => navigate("/admin")}>
            <i className="fa-solid fa-arrow-left"></i> Back to Dashboard
          </button>
        </nav>
      </aside>

      <main className="admin-main">
        <section className="admin-section">
          <div className="section-header">
            <h3>Add New Product</h3>
          </div>

          <form onSubmit={handleSubmit} className="add-product-form">
            <div className="form-group mb-3">
              <label>Product Name</label>
              <input
                type="text"
                className="form-control"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Price (EGP)</label>
              <input
                type="number"
                className="form-control"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                required
              />
            </div>

            <div className="form-group mb-3">
              <label>Description</label>
              <textarea
                className="form-control"
                rows="3"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              ></textarea>
            </div>

            <div className="form-group mb-4">
              <label>Product Image</label>
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={(e) => setImage(e.target.files[0])}
                required
              />
            </div>
            <div className="form-group mb-3">
  <label>Target Audience</label>
  <select 
    className="form-control" 
    value={category} 
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="Men">Men</option>
    <option value="Women">Women</option>
  </select>
</div>

            <button type="submit" className="add-btn w-100 py-3">
              <i className="fa-solid fa-plus"></i> Publish Product
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}