import React from 'react';

const Footer = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    alert('¡Gracias por suscribirte! Te enviaremos nuestras mejores ofertas.');
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="text-warning">
              <i className="fas fa-pizza-slice me-2"></i>PizzaMania
            </h5>
            <p className="text-muted">
              La mejor pizzería de la ciudad, sirviendo auténticas pizzas italianas desde 2003.
            </p>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="#" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" aria-label="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" aria-label="YouTube">
                <i className="fab fa-youtube"></i>
              </a>
            </div>
          </div>
          
          <div className="col-lg-2 col-md-6 mb-4">
            <h6 className="text-warning">Enlaces Rápidos</h6>
            <ul className="list-unstyled">
              <li>
                <a 
                  href="#inicio" 
                  className="text-muted text-decoration-none"
                  onClick={(e) => { e.preventDefault(); scrollToSection('inicio'); }}
                >
                  Inicio
                </a>
              </li>
              <li>
                <a 
                  href="#menu" 
                  className="text-muted text-decoration-none"
                  onClick={(e) => { e.preventDefault(); scrollToSection('menu'); }}
                >
                  Menú
                </a>
              </li>
              <li>
                <a 
                  href="#nosotros" 
                  className="text-muted text-decoration-none"
                  onClick={(e) => { e.preventDefault(); scrollToSection('nosotros'); }}
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a 
                  href="#contacto" 
                  className="text-muted text-decoration-none"
                  onClick={(e) => { e.preventDefault(); scrollToSection('contacto'); }}
                >
                  Contacto
                </a>
              </li>
            </ul>
          </div>
          
          <div className="col-lg-3 col-md-6 mb-4">
            <h6 className="text-warning">Horarios</h6>
            <ul className="list-unstyled text-muted">
              <li>Lunes - Viernes: 11:00 AM - 11:00 PM</li>
              <li>Sábado - Domingo: 10:00 AM - 12:00 AM</li>
            </ul>
          </div>
          
          <div className="col-lg-3 mb-4">
            <h6 className="text-warning">Newsletter</h6>
            <p className="text-muted">Suscríbete para recibir ofertas especiales</p>
            <form onSubmit={handleNewsletterSubmit}>
              <div className="input-group">
                <input 
                  type="email" 
                  className="form-control" 
                  placeholder="Tu email"
                  required
                />
                <button className="btn btn-warning" type="submit">
                  Suscribirse
                </button>
              </div>
            </form>
          </div>
        </div>
        
        <hr className="my-4" />
        
        <div className="text-center text-muted">
          <p>&copy; 2024 PizzaMania. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

