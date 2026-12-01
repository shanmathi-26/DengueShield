import React, { useState, useRef, useEffect } from 'react';
import axios from '../api/axios'; // Or standard axios if relative path is different

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hello! I am the DengueShield AI Assistant. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState("");
  const [language, setLanguage] = useState("en");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { text: userMsg, isBot: false }]);
    setInput("");
    setIsLoading(true);

    try {
      // Use full URL if running separately, else relative /ai/chatbot
      const res = await axios.post('/ai/chatbot', { message: userMsg, language: language });
      if (res.data && res.data.reply) {
        setMessages(prev => [...prev, { text: res.data.reply, isBot: true }]);
      } else {
        const errorMsg = language === "ta" 
          ? "மன்னிக்கவும், உங்கள் கோரிக்கையை தற்போது செயல்படுத்த முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்."
          : "Sorry, I couldn't process your request right now. Please try again.";
        setMessages(prev => [...prev, { text: errorMsg, isBot: true }]);
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.reply) {
        setMessages(prev => [...prev, { text: err.response.data.reply, isBot: true }]);
      } else {
        const errorMsg = language === "ta" 
          ? "மன்னிக்கவும், உங்கள் கோரிக்கையை தற்போது செயல்படுத்த முடியவில்லை. தயவுசெய்து மீண்டும் முயற்சிக்கவும்."
          : "Sorry, I couldn't process your request right now. Please try again.";
        setMessages(prev => [...prev, { text: errorMsg, isBot: true }]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <style>
        {`
          @keyframes gentleBounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-5px); }
          }
          .chatbot-btn-hover:hover {
            transform: scale(1.05) translateY(-5px) !important;
            box-shadow: 0 10px 25px rgba(29, 78, 216, 0.4) !important;
          }
        `}
      </style>
      {/* Floating Button */}
      <button 
        className="btn btn-brand shadow-lg d-flex align-items-center justify-content-center gap-2 chatbot-btn-hover"
        style={{ 
          position: 'fixed', bottom: '30px', right: '30px', 
          height: '60px', padding: '0 25px', borderRadius: '30px', 
          zIndex: 1000, animation: 'gentleBounce 3s infinite ease-in-out'
        }}
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className={`bi ${isOpen ? 'bi-x-lg' : 'bi-robot'} fs-4`}></i>
        {!isOpen && <span className="fw-bold fs-6">Ask AI</span>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div 
          className="card shadow-lg"
          style={{ 
            position: 'fixed', bottom: '100px', right: '30px', width: '350px', height: '500px', 
            zIndex: 1000, display: 'flex', flexDirection: 'column', borderRadius: '15px', overflow: 'hidden' 
          }}
        >
          <div className="card-header d-flex flex-nowrap align-items-center justify-content-between border-bottom" style={{ borderColor: 'var(--theme-border)' }}>
            <div className="d-flex align-items-center text-nowrap me-2">
              <i className="bi bi-robot fs-4 me-2 text-primary"></i>
              <h6 className="mb-0 fw-bold">AI Assistant</h6>
            </div>
            <select 
              className="form-select form-select-sm w-auto bg-transparent border-0 text-muted fw-bold" 
              style={{ cursor: 'pointer', boxShadow: 'none' }}
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="en">English</option>
              <option value="ta">தமிழ் (Tamil)</option>
            </select>
          </div>
          
          <div className="card-body" style={{ overflowY: 'auto', flex: 1, padding: '15px' }}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`d-flex mb-3 ${msg.isBot ? 'justify-content-start' : 'justify-content-end'}`}>
                <div 
                  className={`p-3 rounded-4 shadow-sm`}
                  style={{ 
                    maxWidth: '85%', 
                    backgroundColor: msg.isBot ? 'var(--theme-surface-hover)' : 'var(--brand-primary)',
                    color: msg.isBot ? 'var(--theme-text-primary)' : '#fff',
                    border: msg.isBot ? '1px solid var(--theme-border)' : 'none'
                  }}
                >
                  <p className="mb-0" style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem' }}>{msg.text}</p>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="d-flex justify-content-start mb-3">
                <div className="p-3 rounded-4 shadow-sm text-muted" style={{ backgroundColor: 'var(--theme-surface-hover)', border: '1px solid var(--theme-border)' }}>
                  <div className="spinner-grow spinner-grow-sm me-1" role="status"></div>
                  <div className="spinner-grow spinner-grow-sm me-1" role="status"></div>
                  <div className="spinner-grow spinner-grow-sm" role="status"></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="card-footer border-top p-3" style={{ borderColor: 'var(--theme-border)' }}>
            <form onSubmit={handleSend} className="d-flex gap-2 align-items-center">
              <input 
                type="text" 
                className="form-control rounded-pill flex-grow-1" 
                placeholder="Ask something..."
                style={{ height: '45px', paddingLeft: '20px' }}
                value={input}
                onChange={e => setInput(e.target.value)}
              />
              <button 
                type="submit" 
                className="btn btn-brand rounded-circle d-flex align-items-center justify-content-center shadow-sm" 
                style={{ width: '45px', height: '45px', flexShrink: 0, padding: 0 }}
                disabled={isLoading || !input.trim()}
              >
                <i className="bi bi-send-fill" style={{ marginLeft: '-2px', marginTop: '2px' }}></i>
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatbotWidget;
