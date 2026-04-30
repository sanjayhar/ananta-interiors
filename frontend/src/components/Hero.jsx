import '../styles/hero.css';
import heroBg from '/images/hero_banner.png';

export default function Hero() {
  const scrollToPortfolio = (e) => {
    e.preventDefault();
    document.querySelector('#portfolio')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToEnquiry = (e) => {
    e.preventDefault();
    document.querySelector('#enquiry')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero" id="hero">
      <div className="hero-bg">
        <img src={heroBg} alt="Luxury Indian Interior Design" />
      </div>
      <div className="hero-overlay" />
      <div className="hero-pattern" />

      {/* Decorative mandala elements */}
      <div className="hero-decor-left">
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg">
          <circle cx="60" cy="60" r="55" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
          <circle cx="60" cy="60" r="40" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
          <circle cx="60" cy="60" r="25" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
          {[...Array(8)].map((_, i) => (
            <line key={i} x1="60" y1="5" x2="60" y2="115"
              stroke="#C9A84C" strokeWidth="0.3"
              transform={`rotate(${i * 22.5} 60 60)`} />
          ))}
        </svg>
      </div>
      <div className="hero-decor-right">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <path d="M50 5L95 50L50 95L5 50Z" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
          <path d="M50 20L80 50L50 80L20 50Z" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="#C9A84C" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="hero-content">
        <div className="hero-badge">
          <div className="hero-badge-dot" />
          <span>Crafting Luxury Since 2010</span>
        </div>

        <h1 className="hero-title">
          Where Tradition Meets<br />
          <span className="gold-text">Timeless Elegance</span>
        </h1>

        <p className="hero-subtitle">
          We transform Indian homes and commercial spaces into breathtaking masterpieces — 
          blending heritage craftsmanship with contemporary luxury.
        </p>

        <div className="hero-actions">
          <a href="#portfolio" className="btn-primary" onClick={scrollToPortfolio}>
            Explore Our Work
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
          <a href="#enquiry" className="btn-outline" onClick={scrollToEnquiry}>
            Book Consultation
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator" onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}>
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}
