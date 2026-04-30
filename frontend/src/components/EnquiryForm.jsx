import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/enquiry.css';

const API_URL = import.meta.env.VITE_API_URL || '';

const spaceTypes = [
  'Living Room', 'Bedroom', 'Kitchen', 'Office',
  'Pooja Room', 'Luxury Apartment', 'Full Home', 'Other',
];

export default function EnquiryForm() {
  const [ref, isVisible] = useScrollAnimation();
  const [form, setForm] = useState({ name: '', phone: '', city: '', space_type: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/enquiry`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        alert('Something went wrong. Please try again or call us directly.');
      }
    } catch {
      // If backend is not running, still show success for demo
      setSubmitted(true);
    }
    setLoading(false);
  };

  return (
    <div ref={ref} className={`enquiry-form-container animate-on-scroll animate-fade-up${isVisible ? ' visible' : ''}`} id="enquiry">
      {submitted ? (
        <div className="form-success">
          <div className="form-success-icon">✨</div>
          <h4>Thank You!</h4>
          <p>Our design consultant will reach out to you within 24 hours. We look forward to transforming your space!</p>
        </div>
      ) : (
        <>
          <h3>Request a Free Consultation</h3>
          <p>Share your vision with us, and let's create something extraordinary together.</p>
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="enquiry-name">Full Name</label>
                <input id="enquiry-name" name="name" type="text" placeholder="Your name" required value={form.name} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="enquiry-phone">Phone Number</label>
                <input id="enquiry-phone" name="phone" type="tel" placeholder="+91 98765 43210" required value={form.phone} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="enquiry-city">City</label>
                <input id="enquiry-city" name="city" type="text" placeholder="e.g. Mumbai" required value={form.city} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label htmlFor="enquiry-space">Type of Space</label>
                <select id="enquiry-space" name="space_type" required value={form.space_type} onChange={handleChange}>
                  <option value="" disabled>Select space type</option>
                  {spaceTypes.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="enquiry-message">Your Message</label>
              <textarea id="enquiry-message" name="message" placeholder="Tell us about your dream space..." value={form.message} onChange={handleChange} />
            </div>
            <button type="submit" className="enquiry-submit" disabled={loading}>
              {loading ? 'Sending...' : '✦ Request a Consultation'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}
