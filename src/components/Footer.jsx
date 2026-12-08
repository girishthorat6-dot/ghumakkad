import ghumakkadLogo from '../assets/ghumakkad-logo.png';
import { NAV_LINKS } from '../data/ghumakkadData';
import './Footer.css';

export function Footer({ onNavigate, onDadaContext }) {
  return (
    <footer
      className="footer"
      data-dada-context="footer"
      onMouseEnter={() => onDadaContext?.('footer')}
    >
      <div className="container footer__inner">
        <div className="footer__brand-col">
          <button
            type="button"
            className="footer__logo-btn"
            onClick={() => onNavigate('/')}
            aria-label="Ghumakkad Home"
          >
            <img src={ghumakkadLogo} alt="Ghumakkad" className="footer__logo-img" />
          </button>
          <p className="footer__tagline handwritten">Not all those who wander are lost.</p>
          <p className="footer__closing">
            The map is waiting. The road is calling. What are you waiting for?
          </p>
          <p className="footer__motto">GHUMAKKAD – Discover More. Wander Further.</p>
        </div>

        <div className="footer__links-col">
          <h3 className="footer__heading">Explore</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((item) => (
              <li key={item.path}>
                <button
                  type="button"
                  className="footer__link"
                  onClick={() => onNavigate(item.path)}
                >
                  {item.label}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/explore')}
              >
                Explore Search
              </button>
            </li>
          </ul>
        </div>

        <div className="footer__links-col">
          <h3 className="footer__heading">Featured Worlds</h3>
          <ul className="footer__list">
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/destinations/spiti-valley')}
              >
                Spiti Valley, Himachal
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/destinations/thar-khuri')}
              >
                Khuri Dunes, Rajasthan
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/destinations/alappuzha')}
              >
                Alappuzha, Kerala
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/destinations/meghalaya')}
              >
                Meghalaya Cloudlands
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer__link"
                onClick={() => onNavigate('/destinations/ziro-valley')}
              >
                Ziro Valley, Arunachal
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <span>Discover · Wander · Experience</span>
        <span>Crafted with curiosity for India’s roads less travelled.</span>
      </div>
    </footer>
  );
}
