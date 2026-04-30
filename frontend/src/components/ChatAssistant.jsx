import { useState, useRef, useEffect } from 'react';
import '../styles/chat.css';

const API_URL = import.meta.env.VITE_API_URL || '';

const WELCOME_MSG = {
  role: 'assistant',
  content: "Namaste! 🙏 Welcome to Ananta Interiors. I'm your design consultant assistant. How can I help you today? Feel free to ask about our services, pricing, timelines, or anything about interior design!",
};

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MSG]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text) return;

    const userMsg = { role: 'user', content: text };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch(`${API_URL}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: updated.map(m => ({ role: m.role, content: m.content })),
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setMessages(prev => [...prev, { role: 'assistant', content: data.response }]);
      } else {
        setMessages(prev => [...prev, {
          role: 'assistant',
          content: "I apologize, but I'm having a little trouble right now. Please try again in a moment, or feel free to reach us directly on WhatsApp or call us at +91 98765 43210.",
        }]);
      }
    } catch {
      // Fallback responses when backend isn't available
      const fallback = getFallbackResponse(text);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: 'assistant', content: fallback }]);
      }, 800);
    }
    setTyping(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  if (!open) {
    return (
      <button className="chat-bubble" onClick={() => setOpen(true)} aria-label="Open chat">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
        </svg>
        <div className="chat-bubble-badge" />
      </button>
    );
  }

  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-header-avatar">A</div>
          <div className="chat-header-text">
            <h4>Design Consultant</h4>
            <span><span className="online-dot" /> Online</span>
          </div>
        </div>
        <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">✕</button>
      </div>

      <div className="chat-messages">
        {messages.map((msg, i) => (
          <div key={i} className={`chat-message ${msg.role}`}>
            {msg.content}
          </div>
        ))}
        {typing && (
          <div className="chat-typing">
            <span /><span /><span />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <input
          className="chat-input"
          type="text"
          placeholder="Ask about our services..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="chat-send" onClick={sendMessage} disabled={!input.trim() || typing} aria-label="Send message">
          <svg viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function getFallbackResponse(input) {
  const q = input.toLowerCase();
  if (q.includes('price') || q.includes('cost') || q.includes('budget') || q.includes('rate'))
    return "Our projects typically range from ₹8 lakhs for a single room makeover to ₹50 lakhs+ for full luxury home interiors. Every project is unique, so we'd love to understand your vision and provide a detailed, personalised quote. Would you like to schedule a free consultation?";
  if (q.includes('vastu'))
    return "Absolutely! Vastu-based design is one of our core specialities. Our team includes certified Vastu consultants who work closely with our designers to ensure every element — from room placement to colour choices — aligns with Vastu Shastra principles. 🏠";
  if (q.includes('time') || q.includes('long') || q.includes('duration') || q.includes('days'))
    return "Timelines vary by project scope: a single bedroom typically takes 4-6 weeks, a full 2/3 BHK apartment takes 8-12 weeks, and luxury villas can take 3-6 months. We always provide a detailed timeline during our initial consultation.";
  if (q.includes('kitchen'))
    return "Our modular kitchen designs are among our most popular services! We offer everything from classic Indian kitchen layouts to contemporary European-inspired designs, with premium finishes from brands like Hettich, Hafele, and Blum. Prices start from ₹3.5 lakhs.";
  if (q.includes('hello') || q.includes('hi') || q.includes('namaste'))
    return "Namaste! 🙏 Welcome to Ananta Interiors! How can I help you today? I can tell you about our services, pricing, project timelines, or help you schedule a consultation.";
  return "That's a great question! Our design team would love to discuss this in detail with you. For the most accurate information, I'd recommend scheduling a free consultation where we can understand your specific needs. You can also reach us directly at +91 98765 43210 or via WhatsApp. Would you like me to help with anything else?";
}
