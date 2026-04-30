import { useState, useEffect } from 'react';
import '../styles/navbar.css';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Testimonials', href: '#testimonials' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="navbar">
        <div className="navbar-inner">
          <a className="navbar-logo" href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <svg className="navbar-logo-icon" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#C9A84C' }} />
                  <stop offset="100%" style={{ stopColor: '#D4BC6A' }} />
                </linearGradient>
              </defs>
              <circle cx="50" cy="50" r="46" fill="none" stroke="url(#logoGrad)" strokeWidth="2" />
              <text x="50" y="60" fontFamily="'Playfair Display', serif" fontSize="36" fontWeight="bold" fill="url(#logoGrad)" textAnchor="middle">A</text>
            </svg>
            <div className="navbar-logo-text">
              Ananta
              <span>Interiors</span>
            </div>
          </a>

          <div className="navbar-links">
            {navLinks.map(link => (
              <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
                {link.label}
              </a>
            ))}
            <a href="#enquiry" className="navbar-cta" onClick={(e) => handleNavClick(e, '#enquiry')}>
              Get Quote
            </a>
          </div>

          <button
            className={`hamburger${mobileOpen ? ' active' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${mobileOpen ? ' open' : ''}`}>
        {navLinks.map(link => (
          <a key={link.href} href={link.href} onClick={(e) => handleNavClick(e, link.href)}>
            {link.label}
          </a>
        ))}
        <a href="#enquiry" onClick={(e) => handleNavClick(e, '#enquiry')} style={{ color: '#C9A84C' }}>
          Get a Quote
        </a>
      </div>
    </>
  );
}
