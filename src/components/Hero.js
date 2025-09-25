import React from 'react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="inicio" className="hero-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6 hero-content">
            <h1 className="display-4 fw-bold mb-4 fade-in-up">
              ¡La Mejor Pizza de la Ciudad!
            </h1>
            <p className="lead mb-4 fade-in-up">
              Descubre el sabor auténtico de Italia con nuestros ingredientes frescos y recetas tradicionales. 
              Cada pizza es una obra de arte culinaria.
            </p>
            <div className="d-flex gap-3 flex-wrap fade-in-up">
              <button 
                className="btn btn-custom btn-lg"
                onClick={() => scrollToSection('menu')}
              >
                <i className="fas fa-shopping-cart me-2"></i>Ordenar Ahora
              </button>
              <button 
                className="btn btn-outline-light btn-lg"
                onClick={() => scrollToSection('menu')}
              >
                <i className="fas fa-play me-2"></i>Ver Menú
              </button>
            </div>
          </div>
          <div className="col-lg-6">
            <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img 
                    src="https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    className="d-block w-100" 
                    alt="Pizza Margherita"
                  />
                </div>
                <div className="carousel-item">
                  <img 
                    src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    className="d-block w-100" 
                    alt="Pizza Pepperoni"
                  />
                </div>
                <div className="carousel-item">
                  <img 
                    src="https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                    className="d-block w-100" 
                    alt="Pizza Vegetariana"
                  />
                </div>
              </div>
              <button 
                className="carousel-control-prev" 
                type="button" 
                data-bs-target="#heroCarousel" 
                data-bs-slide="prev"
              >
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button 
                className="carousel-control-next" 
                type="button" 
                data-bs-target="#heroCarousel" 
                data-bs-slide="next"
              >
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

