import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'Inicio' },
    { path: '/quienes-somos', label: 'Quiénes Somos' },
    { path: '/planes', label: 'Planes' },
    { path: '/servicios', label: 'Servicios' },
    { path: '/demo-carrito', label: 'Demo Carrito' },
    { path: '/marketing', label: 'Marketing' },
    { path: '/contacto', label: 'Contacto' },
  ];

  const handleLinkClick = () => setIsMenuOpen(false);

  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo">
          <h1>Tech<span>Soluciones</span></h1>
        </Link>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <li key={link.path}>
              <Link
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={handleLinkClick}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className={`hamburger ${isMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menú de navegación"
        >
          <span className="bar" />
          <span className="bar" />
          <span className="bar" />
        </button>
      </nav>
    </header>
  );
}
