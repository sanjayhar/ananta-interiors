import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/testimonials.css';

const testimonials = [
  {
    text: "Ananta Interiors transformed our 3BHK into a palace. The attention to detail in the jaali work and the Rajasthani-inspired living room exceeded every expectation. Truly world-class craftsmanship!",
    name: 'Priya & Rahul Sharma',
    city: 'Mumbai, Maharashtra',
    initials: 'PS',
    rating: 5,
  },
  {
    text: "We wanted a modern home that still felt rooted in our Tamil heritage. Ananta delivered beautifully — the Chettinad-inspired elements in our hall are the talk of the neighbourhood. Exceptional work!",
    name: 'Dr. Lakshmi Venkatesh',
    city: 'Chennai, Tamil Nadu',
    initials: 'LV',
    rating: 5,
  },
  {
    text: "From Vastu consultation to the final 3D walkthrough, Ananta made the entire process seamless. Our Indiranagar apartment now looks straight out of an Architectural Digest feature. Highly recommended!",
    name: 'Arun & Meghana Reddy',
    city: 'Bengaluru, Karnataka',
    initials: 'AR',
    rating: 5,
  },
  {
    text: "Our corporate office needed to reflect both tradition and innovation. Ananta created a space that impresses every client who walks in — the brass accents and the reception area are magnificent.",
    name: 'Vikram Singh Rathore',
    city: 'New Delhi',
    initials: 'VR',
    rating: 5,
  },
  {
    text: "The pooja room they designed for us is nothing short of divine. The teak wood mandir with brass detailing and the ambient lighting create such a peaceful atmosphere. Our family is truly grateful.",
    name: 'Sunita & Rajesh Agarwal',
    city: 'Jaipur, Rajasthan',
    initials: 'SA',
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [ref, isVisible] = useScrollAnimation();

  useEffect(() => {
    const timer = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div ref={ref} className={`testimonials-carousel animate-on-scroll animate-fade-up${isVisible ? ' visible' : ''}`}>
      <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: 'var(--fs-h3)', color: 'var(--color-burgundy-deep)', marginBottom: 'var(--space-sm)' }}>
        What Our Clients Say
      </h3>
      <hr className="gold-divider" style={{ margin: 'var(--space-sm) 0 var(--space-xl)' }} />

      <div className="testimonial-cards">
        {testimonials.map((t, i) => (
          <div key={i} className={`testimonial-card${i === active ? ' active' : ''}`}>
            <div className="testimonial-quote-icon">"</div>
            <p className="testimonial-text">{t.text}</p>
            <div className="testimonial-stars">
              {[...Array(t.rating)].map((_, j) => (
                <span key={j} className="testimonial-star">★</span>
              ))}
            </div>
            <div className="testimonial-author">
              <div className="testimonial-avatar">{t.initials}</div>
              <div className="testimonial-author-info">
                <h4>{t.name}</h4>
                <span>{t.city}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="testimonial-nav">
        {testimonials.map((_, i) => (
          <button
            key={i}
            className={`testimonial-dot${i === active ? ' active' : ''}`}
            onClick={() => setActive(i)}
            aria-label={`View testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
