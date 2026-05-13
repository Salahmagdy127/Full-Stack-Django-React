import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function CartCheckout() {
  const navigate = useNavigate();

  // 1. سحب المنتجات الحقيقية من السلة (localStorage)
  const [cartItems] = useState(() => {
    const savedCart = localStorage.getItem("cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // حساب الإجمالي الحقيقي بناءً على المنتجات اللي في السلة
  const totalPrice = cartItems
    .reduce((acc, item) => acc + item.price * item.quantity, 0)
    .toFixed(2);

  // 2. States عشان نمسك الداتا من الفورم
  const [shippingData, setShippingData] = useState({
    full_name: "",
    email: "",
    governorate: "",
    city: "",
    address: "",
    phone: "",
    alt_phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("cash");

  // 3. الفانكشن اللي بتبعت للباك إند
  const handleConfirmOrder = async (e) => {
    e.preventDefault();

    // تشيك بسيط لو السلة فاضية
    if (cartItems.length === 0) {
      toast.error("Your cart is empty! Add some products first.");
      return;
    }

    // تجميع الأصناف في نص واحد
    const itemsString = cartItems.map(item => `${item.quantity}x ${item.name}`).join(", ");

    // حفظ الإيميل والمنتجات مع العنوان (حيلة عشان منعملش Migrations في الباك إند)
    const fullAddress = `Email: ${shippingData.email} - Address: ${shippingData.governorate}, ${shippingData.city}, ${shippingData.address} || Items: ${itemsString}`;

    const orderData = {
      full_name: shippingData.full_name,
      address: fullAddress,
      phone: shippingData.phone,
      payment_method: paymentMethod,
      total_price: totalPrice,
      items: cartItems, // بنبعت الأصناف اللي اشتراها عشان تظهر للأدمن
    };

    try {
      const response = await fetch("http://127.0.0.1:8000/api/orders/add/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        // ده الـ Alert الصح اللي بيظهر بعد نجاح العملية
        alert("Order Placed Successfully! 🎉 Our team will contact you soon.");

        // الزتونة: نمسح السلة من المتصفح عشان تفضي
        localStorage.removeItem("cart");
        // نبلغ الهيدر إن السلة فضيت عشان الرقم اللي فوق يختفي
        window.dispatchEvent(new Event("cartUpdated"));

        // نرجعه لصفحة الهوم
        navigate("/");
      } else {
        toast.error("Failed to place order. Please try again.");
      }
    } catch (error) {
      toast.error("Server connection failed! Make sure Backend is running.");
    }
  };

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Order Summary */}
        <div className="col-lg-4 order-lg-2">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-white py-3 border-0">
              <h5 className="mb-0 fw-bold">Order Summary</h5>
            </div>
            <div className="card-body">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div key={item.id} className="d-flex justify-content-between mb-2">
                    <span>
                      {item.name} <small className="text-muted">x{item.quantity}</small>
                    </span>
                    <span className="fw-medium">
                      {(item.price * item.quantity).toFixed(2)} EGP
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-muted">No items in cart</p>
              )}
              <hr />
              <div className="d-flex justify-content-between mb-0 fs-5 fw-bold text-primary">
                <span>Total</span>
                <span>{totalPrice} EGP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Shipping & Payment Form */}
        <div className="col-lg-8 order-lg-1">
          <div className="card shadow-sm border-0 p-4">
            <form onSubmit={handleConfirmOrder}>
              <h4 className="mb-4 text-secondary">
                <i className="fa-solid fa-truck-fast me-2"></i>Shipping Information
              </h4>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your full name"
                    value={shippingData.full_name}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, full_name: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Email Address</label>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="name@example.com"
                    value={shippingData.email}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, email: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Governorate</label>
                  <select
                    className="form-select"
                    value={shippingData.governorate}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, governorate: e.target.value })
                    }
                    required
                  >
                    <option value="">Select Governorate</option>
                    <option value="Cairo">Cairo</option>
                    <option value="Giza">Giza</option>
                    <option value="Alexandria">Alexandria</option>
                    <option value="Dakahlia">Dakahlia</option>
                    <option value="Red Sea">Red Sea</option>
                    <option value="Beheira">Beheira</option>
                    <option value="Fayoum">Fayoum</option>
                    <option value="Gharbia">Gharbia</option>
                    <option value="Ismailia">Ismailia</option>
                    <option value="Menofia">Menofia</option>
                    <option value="Minya">Minya</option>
                    <option value="Qaliubiya">Qaliubiya</option>
                    <option value="New Valley">New Valley</option>
                    <option value="Suez">Suez</option>
                    <option value="Aswan">Aswan</option>
                    <option value="Assiut">Assiut</option>
                    <option value="Beni Suef">Beni Suef</option>
                    <option value="Port Said">Port Said</option>
                    <option value="Damietta">Damietta</option>
                    <option value="Sharkia">Sharkia</option>
                    <option value="South Sinai">South Sinai</option>
                    <option value="Kafr Al Sheikh">Kafr Al Sheikh</option>
                    <option value="Matrouh">Matrouh</option>
                    <option value="Luxor">Luxor</option>
                    <option value="Qena">Qena</option>
                    <option value="North Sinai">North Sinai</option>
                    <option value="Sohag">Sohag</option>
                  </select>
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">City / Area</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your city or area"
                    value={shippingData.city}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, city: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-12 mb-3">
                  <label className="form-label fw-bold">Street Address</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Street name, Building number, Flat"
                    value={shippingData.address}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, address: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="01xxxxxxxxx"
                    value={shippingData.phone}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, phone: e.target.value })
                    }
                    required
                  />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold">Alternative Phone</label>
                  <input
                    type="text"
                    className="form-control"
                    value={shippingData.alt_phone}
                    onChange={(e) =>
                      setShippingData({ ...shippingData, alt_phone: e.target.value })
                    }
                  />
                </div>
              </div>

              <hr className="my-4" />

              <h4 className="mb-4 text-secondary">
                <i className="fa-solid fa-credit-card me-2"></i>Payment Method
              </h4>
              <div className="d-flex gap-4 mb-4">
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="cash"
                    value="cash"
                    checked={paymentMethod === "cash"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label className="form-check-label fw-bold" htmlFor="cash">
                    Cash on Delivery
                  </label>
                </div>
                <div className="form-check">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="payment"
                    id="visa"
                    value="visa"
                    checked={paymentMethod === "visa"}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  />
                  <label className="form-check-label fw-bold" htmlFor="visa">
                    Visa / MasterCard
                  </label>
                </div>
              </div>

              {paymentMethod === "visa" && (
                <div className="p-3 border rounded bg-light mb-4 shadow-sm animate__animated animate__fadeIn">
                  <div className="mb-3">
                    <label className="form-label small fw-bold">CARD NUMBER</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="**** **** **** ****"
                    />
                  </div>
                  <div className="row">
                    <div className="col-6">
                      <input type="text" className="form-control" placeholder="MM/YY" />
                    </div>
                    <div className="col-6">
                      <input type="password" className="form-control" placeholder="CVV" />
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary btn-lg w-100 shadow-sm mt-2 py-3 fw-bold"
              >
                {paymentMethod === "cash" ? "Place Order (Cash)" : "Pay & Confirm Order"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}