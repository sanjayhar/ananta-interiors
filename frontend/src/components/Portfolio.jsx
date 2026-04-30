import { useState } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/portfolio.css';

import livingImg from '/images/portfolio_living.png';
import bedroomImg from '/images/portfolio_bedroom.png';
import kitchenImg from '/images/portfolio_kitchen.png';
import officeImg from '/images/portfolio_office.png';
import poojaImg from '/images/portfolio_pooja.png';
import apartmentImg from '/images/portfolio_apartment.png';

const categories = ['All', 'Living Rooms', 'Bedrooms', 'Kitchens', 'Offices', 'Pooja Rooms', 'Luxury Apartments'];

const projects = [
  { id: 1, title: 'Royal Heritage Villa', location: 'Jaipur, Rajasthan', category: 'Living Rooms', image: livingImg },
  { id: 2, title: 'Serene Master Suite', location: 'Mumbai, Maharashtra', category: 'Bedrooms', image: bedroomImg },
  { id: 3, title: 'Artisan Modular Kitchen', location: 'Bengaluru, Karnataka', category: 'Kitchens', image: kitchenImg },
  { id: 4, title: 'Corporate Elegance', location: 'Gurugram, Haryana', category: 'Offices', image: officeImg },
  { id: 5, title: 'Sacred Sanctum Mandir', location: 'Chennai, Tamil Nadu', category: 'Pooja Rooms', image: poojaImg },
  { id: 6, title: 'Skyline Penthouse', location: 'Delhi NCR', category: 'Luxury Apartments', image: apartmentImg },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [ref, isVisible] = useScrollAnimation();

  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <section className="portfolio section" id="portfolio">
      <div className="container-wide">
        <div ref={ref} className={`animate-on-scroll animate-fade-up${isVisible ? ' visible' : ''}`}>
          <h2 className="section-title">Our Signature Works</h2>
          <hr className="gold-divider" />
          <p className="section-subtitle">
            Each project is a testament to our commitment to excellence — explore spaces we've transformed across India.
          </p>
        </div>

        <div className="portfolio-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`portfolio-filter-btn${activeFilter === cat ? ' active' : ''}`}
              onClick={() => setActiveFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="portfolio-grid">
          {filtered.map((project) => (
            <div className="portfolio-card" key={project.id}>
              <img className="portfolio-card-image" src={project.image} alt={project.title} />
              
              <div className="portfolio-card-info">
                <div className="portfolio-card-info-title">{project.title}</div>
                <div className="portfolio-card-info-loc">{project.location}</div>
              </div>

              <div className="portfolio-card-overlay">
                <span className="portfolio-card-category">{project.category}</span>
                <h3 className="portfolio-card-title">{project.title}</h3>
                <span className="portfolio-card-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {project.location}
                </span>
                <button className="portfolio-card-btn">
                  View More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
