import Testimonials from './Testimonials';
import EnquiryForm from './EnquiryForm';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/testimonials.css';

export default function TestimonialsSection() {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container-wide">
        <div ref={ref} className={`animate-on-scroll animate-fade-up${isVisible ? ' visible' : ''}`} style={{ textAlign: 'center', marginBottom: 'var(--space-3xl)' }}>
          <h2 className="section-title">Hear From Our Clients</h2>
          <hr className="gold-divider" />
          <p className="section-subtitle">
            Over 500 families and businesses across India trust Ananta Interiors to bring their vision to life.
          </p>
        </div>

        <div className="testimonials-wrapper">
          <Testimonials />
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
