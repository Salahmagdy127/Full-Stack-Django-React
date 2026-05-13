import React, { useState, useEffect, useRef } from 'react';
import './Chatbot.css';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! 👋 I'm the Stera Assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const toggleChat = () => setIsOpen(!isOpen);

  const quickOptions = [
    { label: "🚚 Delivery", query: "delivery" },
    { label: "♻️ Returns", query: "return" },
    { label: "💳 Payment", query: "payment" },
    { label: "📞 Support", query: "support" }
  ];

  const handleSend = (e, customQuery = null) => {
    if (e) e.preventDefault();
    const userMessage = customQuery || input.trim();
    
    if (!userMessage) return;

    setMessages(prev => [...prev, { text: userMessage, sender: "user" }]);
    if (!customQuery) setInput("");

    // Simple AI Logic (Keyword Matching)
    setTimeout(() => {
      let botResponse = "I'm still learning! 🤖 Please contact our support team for more details.";
      const lowerInput = userMessage.toLowerCase();

      if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        botResponse = "Hi there! Looking for anything specific today?";
      } else if (lowerInput.includes("shipping") || lowerInput.includes("delivery")) {
        botResponse = "We offer fast delivery starting from 10 EGP. It usually takes 3-5 business days! 🚚";
      } else if (lowerInput.includes("return") || lowerInput.includes("refund")) {
        botResponse = "You can return any item within 7 days for a full refund. No questions asked! ♻️";
      } else if (lowerInput.includes("payment") || lowerInput.includes("visa")) {
        botResponse = "We accept Visa, MasterCard, and Cash on Delivery. 💳";
      } else if (lowerInput.includes("order") || lowerInput.includes("track")) {
        botResponse = "You can track your order status directly from your account or contact our support.";
      } else if (lowerInput.includes("price") || lowerInput.includes("cost")) {
        botResponse = "Our prices are very competitive! Check the shop page for the latest offers.";
      } else if (lowerInput.includes("contact") || lowerInput.includes("support")) {
        botResponse = "You can reach us through the 'Contact' page, and our team will get back to you ASAP. 📞";
      }

      setMessages(prev => [...prev, { text: botResponse, sender: "bot" }]);
    }, 600);
  };

  return (
    <div className="chatbot-container">
      {/* Floating Button */}
      <button className={`chatbot-toggle-btn ${isOpen ? 'open' : ''}`} onClick={toggleChat}>
        <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-robot'}`}></i>
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window glass-effect">
          <div className="chatbot-header">
            <div className="chatbot-header-info">
              <i className="fa-solid fa-robot header-bot-icon"></i>
              <div>
                <h4>Stera Assistant</h4>
                <span className="status-dot"></span> Online
              </div>
            </div>
            <button className="close-btn" onClick={toggleChat}>&times;</button>
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`message-wrapper ${msg.sender}`}>
                <div className="message-bubble">
                  {msg.text}
                </div>
              </div>
            ))}
            
            {/* Quick Options */}
            <div className="chatbot-options">
              {quickOptions.map((opt, idx) => (
                <button 
                  key={idx} 
                  className="quick-option-btn" 
                  onClick={() => handleSend(null, opt.query)}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            
            <div ref={messagesEndRef} />
          </div>

          <form className="chatbot-input-area" onSubmit={handleSend}>
            <input 
              type="text" 
              placeholder="Type your message..." 
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button type="submit"><i className="fa-solid fa-paper-plane"></i></button>
          </form>
        </div>
      )}
    </div>
  );
}
