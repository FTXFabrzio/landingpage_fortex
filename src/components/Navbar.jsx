import React, { useEffect, useRef, useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import logo from '../assets/logo.png';
import '../styles/Navbar.css';
import { useLanguage } from '../i18n/LanguageContext';
import { useT } from '../i18n/useT';

const LanguageIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M9 6.371c0 4.418 -2.239 6.629 -5 6.629" />
    <path d="M4 6.371h7" />
    <path d="M5 9c0 2.144 2.252 3.908 6 4" />
    <path d="M12 20l4 -9l4 9" />
    <path d="M19.1 18h-6.2" />
    <path d="M6.694 3l.793 .582" />
  </svg>
);

const CaretIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M18 9c.852 0 1.297 .986 .783 1.623l-.076 .084l-6 6a1 1 0 0 1 -1.32 .083l-.094 -.083l-6 -6l-.083 -.094l-.054 -.077l-.054 -.096l-.017 -.036l-.027 -.067l-.032 -.108l-.01 -.053l-.01 -.06l-.004 -.057v-.118l.005 -.058l.009 -.06l.01 -.052l.032 -.108l.027 -.067l.07 -.132l.065 -.09l.073 -.081l.094 -.083l.077 -.054l.096 -.054l.036 -.017l.067 -.027l.108 -.032l.053 -.01l.06 -.01l.057 -.004l12.059 -.002z" />
  </svg>
);

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langWrapRef = useRef(null);
  const { setLang } = useLanguage();
  const { t, lang } = useT();

  useEffect(() => {
    const onDocClick = (e) => {
      if (!langWrapRef.current) return;
      if (!langWrapRef.current.contains(e.target)) setLangOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const links = [
    { label: t('navbar.home'), href: '#inicio' },
    { label: t('navbar.problematic'), href: '#problema' },
    { label: t('navbar.control'), href: '#control' },
    { label: t('navbar.suite'), href: '#suite' },
    { label: t('navbar.compare'), href: '#comparativa' },
    { label: t('navbar.contact'), href: '#contacto' }
  ];

  const handleToggle = () => setOpen((v) => !v);
  const handleClose = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="nav-shell">
        <div className="nav-inner">
          <a className="brand" href="#inicio" aria-label="Fortex Digital Solutions">
            <img src={logo} alt="Fortex logo" />
          </a>

          <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Primary">
            {links.map((link) => (
              <a key={link.href} href={link.href} onClick={handleClose}>
                {link.label}
              </a>
            ))}

            <div className="lang-wrap" ref={langWrapRef}>
              <button
                className="lang-switch"
                type="button"
                aria-haspopup="menu"
                aria-expanded={langOpen}
                onClick={() => setLangOpen((v) => !v)}
              >
                <span className="lang-icon">
                  <LanguageIcon />
                </span>
                <span>{t('navbar.language')}</span>
                <span className="caret-icon">
                  <CaretIcon />
                </span>
              </button>

              {langOpen && (
                <div className="lang-menu" role="menu" aria-label="Language selection">
                  <button
                    type="button"
                    role="menuitem"
                    className={`lang-item ${lang === 'es' ? 'active' : ''}`}
                    onClick={() => {
                      setLang('es');
                      setLangOpen(false);
                      handleClose();
                    }}
                  >
                    <span className="lang-code">ES</span>
                    <span className="lang-name">Español</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    className={`lang-item ${lang === 'en' ? 'active' : ''}`}
                    onClick={() => {
                      setLang('en');
                      setLangOpen(false);
                      handleClose();
                    }}
                  >
                    <span className="lang-code">US</span>
                    <span className="lang-name">English</span>
                  </button>
                </div>
              )}
            </div>
          </nav>

          <button className="nav-toggle" aria-label="Abrir menú" onClick={handleToggle}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
