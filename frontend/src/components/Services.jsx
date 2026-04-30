import { useScrollAnimationMultiple } from '../hooks/useScrollAnimation';
import '../styles/services.css';

const services = [
  {
    title: 'Residential Interior Design',
    desc: 'Bespoke home interiors that reflect your personality, from cozy apartments to sprawling villas.',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
    ),
  },
  {
    title: 'Commercial Spaces',
    desc: 'Inspiring offices, retail stores, and hospitality venues designed for impact and functionality.',
    icon: (
      <svg viewBox="0 0 24 24"><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" /></svg>
    ),
  },
  {
    title: 'Modular Kitchens',
    desc: 'Smart, stylish kitchens with premium finishes — from classic Indian to contemporary European designs.',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M18 8h1a4 4 0 010 8h-1" /><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" /><line x1="6" y1="1" x2="6" y2="4" /><line x1="10" y1="1" x2="10" y2="4" /><line x1="14" y1="1" x2="14" y2="4" /></svg>
    ),
  },
  {
    title: 'False Ceiling & Lighting',
    desc: 'Dramatic ceilings and layered lighting that transform the mood and character of every room.',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M9 18h6" /><path d="M10 22h4" /><path d="M12 2a7 7 0 017 7c0 2.38-1.19 4.47-3 5.74V17H8v-2.26C6.19 13.47 5 11.38 5 9a7 7 0 017-7z" /></svg>
    ),
  },
  {
    title: 'Vastu-Based Design',
    desc: 'Harmonious interiors aligned with Vastu Shastra principles for positive energy and well-being.',
    icon: (
      <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" /><path d="M12 2a15 15 0 014 10 15 15 0 01-4 10 15 15 0 01-4-10A15 15 0 0112 2z" /><line x1="2" y1="12" x2="22" y2="12" /></svg>
    ),
  },
  {
    title: 'Furniture & Decor Sourcing',
    desc: 'Curated collections from artisan workshops, antique markets, and premium brands across India.',
    icon: (
      <svg viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="7" rx="1" /><path d="M5 11V7a2 2 0 012-2h10a2 2 0 012 2v4" /><line x1="7" y1="18" x2="7" y2="21" /><line x1="17" y1="18" x2="17" y2="21" /></svg>
    ),
  },
  {
    title: '3D Visualization',
    desc: 'Photorealistic 3D renders that bring your dream space to life before construction begins.',
    icon: (
      <svg viewBox="0 0 24 24"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
    ),
  },
];

export default function Services() {
  const [setRef, visibleItems] = useScrollAnimationMultiple(services.length);

  return (
    <section className="services section" id="services">
      <div className="container-wide">
        <h2 className="section-title">Our Services</h2>
        <hr className="gold-divider" />
        <p className="section-subtitle">
          From concept to completion — comprehensive design solutions for every space.
        </p>

        <div className="services-grid">
          {services.map((service, i) => (
            <div
              key={i}
              ref={setRef(i)}
              className={`service-card animate-on-scroll animate-fade-up delay-${(i % 4) + 1}${visibleItems.has(i) ? ' visible' : ''}`}
            >
              <div className="service-icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
