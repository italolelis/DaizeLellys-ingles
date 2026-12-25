import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaStar } from 'react-icons/fa';

import siteData from '../../data/site.json';
import './Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const header = siteData?.header || {};
  const menuItems = Array.isArray(header.menu) ? header.menu : [];
  const cta = header.cta || {};
  const publicUrl = process.env.PUBLIC_URL || '';

  const resolvePublicAsset = (path) => {
    if (!path) return '';
    if (/^https?:\/\//i.test(path)) return path;
    const normalizedPath = path.startsWith('/') ? path : `/${path}`;
    return `${publicUrl}${normalizedPath}`;
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const logoSrc = header.logo
    ? resolvePublicAsset(header.logo)
    : `${publicUrl}/images/daize-logo.png`;

  return (
    <header className={`custom-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-wrapper">
        {/* 1. LOGO */}
        <div className="header-logo">
          <NavLink to="/" onClick={closeMenu}>
            <img
              src={logoSrc}
              alt={header.logoAlt || 'Daize Lellys'}
              className="logo-img"
            />
          </NavLink>
        </div>

        {/* 2. BOTÃO HAMBÚRGUER (MOBILE) */}
        <button
          type="button"
          className={`hamburger-btn ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Alternar Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* 3. MENU DE NAVEGAÇÃO */}
        <nav className={`header-nav ${menuOpen ? 'active' : ''}`}>
          {menuItems.map((item, index) => (
            <NavLink
              key={`${item?.rota || 'rota'}-${index}`}
              to={item?.rota || '/'}
              end={item?.rota === '/'}
              onClick={closeMenu}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item?.label || ''}
            </NavLink>
          ))}

          {/* CTA DENTRO DO MENU MOBILE (PARA MANTER A CONVERSÃO ALTA) */}
          {cta?.texto && cta?.linkWhatsapp && (
            <div className="mobile-cta-wrapper">
              <a
                href={cta.linkWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                onClick={closeMenu}
                className="btn-principal-lellys header-btn"
              >
                <span>{cta.texto}</span>
                <span className="btn-icone-estrela">
                  <FaStar size={11} />
                </span>
              </a>
            </div>
          )}
        </nav>

        {/* 4. BOTÃO CTA (DESKTOP) */}
        {cta?.texto && cta?.linkWhatsapp && (
          <div className="header-cta">
            <a
              href={cta.linkWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="btn-principal-lellys header-btn"
            >
              <span>{cta.texto}</span>
              <span className="btn-icone-estrela">
                <FaStar size={11} />
              </span>
            </a>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;