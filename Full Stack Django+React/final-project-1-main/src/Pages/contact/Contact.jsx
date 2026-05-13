import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Contact.css';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [orderId, setOrderId] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const complaints = JSON.parse(localStorage.getItem('complaints') || '[]');
    complaints.push({
      id: Date.now(),
      email,
      phone,
      orderId,
      message,
      date: new Date().toLocaleString(),
      status: 'pending'
    });
    localStorage.setItem('complaints', JSON.stringify(complaints));
    toast.success("Complaint submitted successfully!");
    setEmail('');
    setPhone('');
    setOrderId('');
    setMessage('');
  };
  return (
    <div className="contact-container">
      <div className="contact-card">
        {/* Page header with icon */}
        <div className="contact-header">
          <div className="email-icon">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 14H4V8l8 5 8-5v10zm-8-7L4 6h16l-8 5z"/>
            </svg>
          </div>
          <h2>Complaints</h2>
          <p>Please provide your contact details and order ID so we can investigate your complaint and get back to you.</p>
        </div>

        {/* Contact form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address:</label>
            <div className="input-with-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                <path d="M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V4Zm2-1a1 1 0 0 0-1 1v.217l7 4.2 7-4.2V4a1 1 0 0 0-1-1H2Zm13 2.383-4.708 2.825L15 11.105V5.383Zm-.034 6.876-5.64-3.471L8 9.583l-1.326-.795-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741ZM1 11.105l4.708-2.897L1 5.383v5.722Z"/>
              </svg>
              <input 
                type="email" 
                id="email" 
                placeholder="Enter your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="phone">Phone Number:</label>
            <div className="input-with-icon">
              <i className="fa-solid fa-phone" style={{position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", color: "#888"}}></i>
              <input 
                type="tel" 
                id="phone" 
                placeholder="Enter your phone number" 
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{paddingLeft: "40px"}}
                required 
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="orderId">Order ID (optional):</label>
            <div className="input-with-icon">
              <i className="fa-solid fa-hashtag" style={{position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", color: "#888"}}></i>
              <input 
                type="text" 
                id="orderId" 
                placeholder="e.g. ORD-12" 
                value={orderId}
                style={{paddingLeft: "40px"}}
                onChange={(e) => setOrderId(e.target.value)}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="message">Your Complaint:</label>
            <textarea 
              id="message" 
              rows="5" 
              placeholder="Please describe your problem in detail..." 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}