import { useScrollAnimation } from '../hooks/useScrollAnimation';
import '../styles/about.css';
import aboutImg from '/images/about_section.png';

export default function About() {
  const [ref, isVisible] = useScrollAnimation();

  const highlights = [
    '✦ Vastu-Compliant Designs',
    '✦ 500+ Projects Delivered',
    '✦ Pan-India Presence',
    '✦ Premium Material Sourcing',
    '✦ 3D Visualization',
    '✦ End-to-End Execution',
  ];

  return (
    <section className="about section" id="about">
      <div className="container-wide">
        <div className="about-grid" ref={ref}>
          <div className={`about-image-wrapper animate-on-scroll animate-fade-left${isVisible ? ' visible' : ''}`}>
            <div className="about-image">
              <img src={aboutImg} alt="Ananta Interiors Design Studio" />
            </div>
            <div className="about-image-frame" />
            <div className="about-experience-badge">
              <span className="number">15</span>
              <span className="label">Years of Excellence</span>
            </div>
          </div>

          <div className={`about-content animate-on-scroll animate-fade-right${isVisible ? ' visible' : ''}`}>
            <p className="about-tagline">Our Story</p>
            <h2>Crafting Spaces That Tell Your Story</h2>
            <hr className="gold-divider" />
            <p>
              Founded in 2010, Ananta Interiors was born from a deep passion for transforming
              Indian homes and commercial spaces into extraordinary environments. Our name,
              meaning "infinite" in Sanskrit, reflects our boundless commitment to design excellence.
            </p>
            <p>
              We believe every space has a soul. Our team of seasoned designers blends traditional
              Indian craftsmanship — from intricate jaali work to hand-carved furniture — with
              contemporary aesthetics, creating interiors that honour heritage while embracing
              modern luxury.
            </p>

            <div className="about-highlights">
              {highlights.map((item, i) => (
                <div className="about-highlight-item" key={i}>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
