import React from 'react';

const About = () => {
  const features = [
    {
      icon: "fas fa-leaf",
      title: "Ingredientes Frescos",
      description: "Solo utilizamos ingredientes frescos y de la más alta calidad."
    },
    {
      icon: "fas fa-clock",
      title: "Entrega Rápida",
      description: "Entregamos tu pizza caliente en menos de 30 minutos."
    },
    {
      icon: "fas fa-award",
      title: "Recetas Tradicionales",
      description: "Recetas auténticas italianas transmitidas por generaciones."
    },
    {
      icon: "fas fa-heart",
      title: "Hecho con Amor",
      description: "Cada pizza está preparada con pasión y dedicación."
    }
  ];

  return (
    <section id="nosotros" className="about-section">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <h2 className="section-title text-start">¿Por qué elegir PizzaMania?</h2>
            <p className="lead">Más de 20 años de experiencia creando las mejores pizzas de la ciudad.</p>
            <div className="row g-4 mt-4">
              {features.map((feature, index) => (
                <div key={index} className="col-md-6">
                  <div className="text-center">
                    <div className="feature-icon">
                      <i className={feature.icon}></i>
                    </div>
                    <h5>{feature.title}</h5>
                    <p className="text-muted">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="col-lg-6">
            <img 
              src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              className="img-fluid rounded-4 shadow" 
              alt="Chef preparando pizza"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

