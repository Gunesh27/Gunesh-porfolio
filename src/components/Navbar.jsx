import { useEffect, useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import ThemeToggle from './ThemeToggle';

/**
 * Floating glass navigation bar.
 * - Highlights the active section (scroll spy)
 * - Collapses into a menu on small screens
 * - Smooth scrolling is handled by CSS (`scroll-behavior: smooth`)
 */
export default function Navbar({ links, active, theme, onToggleTheme, brand }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Add a stronger background once the page has been scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with the Escape key.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <nav className="site-nav__bar" aria-label="Main navigation">
        <a href="#home" className="site-nav__brand" onClick={() => setOpen(false)}>
          <span className="site-nav__logo" aria-hidden="true">
            GM
          </span>
          <span className="site-nav__brand-text">{brand}</span>
        </a>

        <ul id="primary-menu" className="site-nav__links">
          {links.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={`site-nav__link ${active === link.id ? 'is-active' : ''}`}
                aria-current={active === link.id ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="site-nav__actions">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <button
            type="button"
            className="site-nav__burger"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="primary-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <FaTimes aria-hidden="true" /> : <FaBars aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
