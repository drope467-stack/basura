import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className={`navbar navbar-expand-lg navbar-custom fixed-top ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <a className="navbar-brand" href="#inicio" onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}>
          <i className="fas fa-pizza-slice me-2"></i>PizzaMania
        </a>
        
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a 
                className="nav-link" 
                href="#inicio"
                onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}
              >
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link" 
                href="#menu"
                onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}
              >
                Menú
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link" 
                href="#nosotros"
                onClick={(e) => { e.preventDefault(); scrollToSection('nosotros'); }}
              >
                Nosotros
              </a>
            </li>
            <li className="nav-item">
              <a 
                className="nav-link" 
                href="#contacto"
                onClick={(e) => { e.preventDefault(); scrollToSection('contacto'); }}
              >
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

