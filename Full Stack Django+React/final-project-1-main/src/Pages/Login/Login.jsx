import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/login/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // بنشيك لو الشخص ده staff (أدمن)
        if (data.is_staff) {
          localStorage.setItem("user", JSON.stringify(data));
          toast.success("Welcome, Admin Salah! 🛡️");
          navigate("/admin");
        } else {
          // لو يوزر عادي، بنرفض دخوله ونقوله دي صفحة إدارة فقط
          toast.error("Access Denied: Admins Only! ⛔");
        }
      } else {
        toast.error(data.error || "Invalid Credentials");
      }
    } catch (error) {
      console.error("Login Error:", error);
      toast.error("Server Error! Check Django.");
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h2>Admin Portal</h2>
          <p>Access the Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label>Admin Email</label>
            <div className="input-wrapper">
              <i className="fa-solid fa-user-shield"></i>
              <input
                type="email"
                placeholder="admin@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <i className="fa-solid fa-lock"></i>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button type="submit" className="login-btn">Secure Login</button>
        </form>
      </div>
    </div>
  );
}