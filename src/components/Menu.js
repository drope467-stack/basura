import React from 'react';

const Menu = () => {
  const pizzas = [
    {
      id: 1,
      name: "Margherita Clásica",
      price: "$12.99",
      description: "Tomate fresco, mozzarella, albahaca y aceite de oliva extra virgen. La pizza más tradicional de Italia.",
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rating: 4.9,
      alt: "Pizza Margherita"
    },
    {
      id: 2,
      name: "Pepperoni Supreme",
      price: "$15.99",
      description: "Pepperoni premium, mozzarella, tomate y especias italianas. Para los amantes del sabor intenso.",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rating: 4.8,
      alt: "Pizza Pepperoni"
    },
    {
      id: 3,
      name: "Garden Fresh",
      price: "$14.99",
      description: "Pimientos, cebolla, champiñones, aceitunas y tomate cherry. Una explosión de sabores vegetales.",
      image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
      rating: 4.7,
      alt: "Pizza Vegetariana"
    }
  ];

  const handleOrder = (pizzaName) => {
    alert(`¡Excelente elección! Has seleccionado ${pizzaName}. Pronto nos pondremos en contacto contigo.`);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <i key={i} className="fas fa-star text-warning"></i>
      );
    }
    return stars;
  };

  return (
    <section id="menu" className="py-5">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Nuestras Especialidades</h2>
          <p className="lead text-muted">Cada pizza está hecha con amor y los mejores ingredientes</p>
        </div>
        <div className="row g-4 mt-4">
          {pizzas.map((pizza) => (
            <div key={pizza.id} className="col-lg-4 col-md-6">
              <div className="card card-custom h-100 position-relative">
                <div className="price-tag">{pizza.price}</div>
                <img 
                  src={pizza.image} 
                  className="card-img-top" 
                  alt={pizza.alt}
                />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{pizza.name}</h5>
                  <p className="card-text flex-grow-1">{pizza.description}</p>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div className="rating">
                      {renderStars(pizza.rating)}
                      <span className="ms-2">({pizza.rating})</span>
                    </div>
                    <button 
                      className="btn btn-custom btn-sm"
                      onClick={() => handleOrder(pizza.name)}
                    >
                      Ordenar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Menu;

