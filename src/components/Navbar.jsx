import { useState } from 'react';
import './Navbar.css';

const LINKS = ['Home', 'About', 'Services', 'Photos', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#home" className="navbar__logo">
          MN
        </a>

        <nav className={`navbar__links ${open ? 'navbar__links--open' : ''}`}>
          {LINKS.map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase()}`}
              className="navbar__link"
              onClick={() => setOpen(false)}
            >
              {label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="navbar__contact">
          <a href="tel:9898484424" className="navbar__contact-item">
            9898484424
          </a>
          <a href="mailto:mnengineering2000@gmail.com" className="navbar__contact-item">
            mnengineering2000@gmail.com
          </a>
        </div>

        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}
