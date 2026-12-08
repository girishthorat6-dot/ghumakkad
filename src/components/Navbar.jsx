import { useState } from 'react';
import ghumakkadLogo from '../assets/ghumakkad-logo.png';
import './Navbar.css';

const TOP_NAV_ITEMS = [
  { label: 'Explore Places', path: '/destinations', description: 'Discover offbeat regions across India' },
  { label: 'How It Works', path: '/#how-it-works', description: 'See how Ghumakkad plans your journey' },
  { label: "Dada's Tips", path: '/hidden-gems', description: 'Secret viewpoints & local wisdom' },
  { label: 'Ask Dada', path: '/explore', description: 'Find destinations by mood & style' },
];

export function Navbar({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNav = (path) => {
    setMenuOpen(false);
    if (path === '/#how-it-works') {
      if (currentPath !== '/') {
        onNavigate('/');
        setTimeout(() => {
          document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
        }, 120);
      } else {
        document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    onNavigate(path);
  };

  const isActive = (itemPath) => {
    if (itemPath === '/#how-it-works') return false;
    return currentPath === itemPath || currentPath.startsWith(`${itemPath}/`);
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar__inner">
        {/* Left: Official Ghumakkad Logo */}
        <button
          type="button"
          className="navbar__brand"
          onClick={() => handleNav('/')}
          aria-label="Ghumakkad Home"
        >
          <img
            src={ghumakkadLogo}
            alt="Ghumakkad"
            className="navbar__logo-img"
          />
        </button>

        {/* Right: Four Navigation Links + Mobile Burger */}
        <div className="navbar__right">
          <nav className="navbar__links" aria-label="Main navigation">
            {TOP_NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`navbar__link ${isActive(item.path) ? 'is-active' : ''}`}
                onClick={() => handleNav(item.path)}
                title={item.description}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={`navbar__burger ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          >
            <span />
            <span />
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer (rendered outside <header> so backdrop-filter doesn't trap fixed positioning) */}
      {menuOpen && (
        <div className="navbar__mobile" role="dialog" aria-label="Mobile navigation">
          <div className="container navbar__mobile-inner">
            {TOP_NAV_ITEMS.map((item) => (
              <button
                key={item.label}
                type="button"
                className={`navbar__mobile-link ${isActive(item.path) ? 'is-active' : ''}`}
                onClick={() => handleNav(item.path)}
              >
                <span>{item.label}</span>
                <small>{item.description}</small>
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
