import React from 'react';

const Contact = () => {
  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Ubicación",
      details: ["Av. Principal 123", "Centro de la Ciudad"]
    },
    {
      icon: "fas fa-phone",
      title: "Teléfono",
      details: ["+1 (555) 123-4567", "+1 (555) 987-6543"]
    },
    {
      icon: "fas fa-clock",
      title: "Horarios",
      details: ["Lun - Dom: 11:00 AM - 11:00 PM", "Abierto todos los días"]
    }
  ];

  return (
    <section id="contacto" className="contact-section">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title text-white">Contáctanos</h2>
          <p className="lead">¿Listo para disfrutar de la mejor pizza? ¡Llámanos o visítanos!</p>
        </div>
        <div className="row g-4">
          {contactInfo.map((info, index) => (
            <div key={index} className="col-lg-4">
              <div className="text-center">
                <div className="feature-icon">
                  <i className={info.icon}></i>
                </div>
                <h5>{info.title}</h5>
                {info.details.map((detail, detailIndex) => (
                  <p key={detailIndex} className="mb-1">{detail}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Formulario de contacto adicional */}
        <div className="row mt-5">
          <div className="col-lg-8 mx-auto">
            <div className="card">
              <div className="card-body">
                <h4 className="card-title text-center mb-4">Envíanos un mensaje</h4>
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Tu nombre"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input 
                        type="email" 
                        className="form-control" 
                        placeholder="Tu email"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Asunto"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <textarea 
                        className="form-control" 
                        rows="4" 
                        placeholder="Tu mensaje"
                        required
                      ></textarea>
                    </div>
                    <div className="col-12 text-center">
                      <button type="submit" className="btn btn-custom btn-lg">
                        <i className="fas fa-paper-plane me-2"></i>Enviar Mensaje
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

