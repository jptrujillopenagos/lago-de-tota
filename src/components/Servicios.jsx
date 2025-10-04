import React from "react";
import "./Servicios.css";

function Servicios() {
  return (
    <section id="servicios" className="servicios">
      <h2>Nuestros Servicios</h2>
      <div className="servicios-grid">
        
        {/* Paseos en Lancha (Card completa clickeable) */}
        <a 
          href="https://tusitio.com/galeria-lancha" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="card-link"
        >
          <div className="card">
            <img 
              src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" 
              alt="Lancha" 
            />
            <h3>Paseos en Lancha</h3>
            <p>Recorre el Lago de Tota con guías locales expertos.</p>
          </div>
        </a>

        {/* Senderismo */}
        <a 
          href="https://tusitio.com/galeria-lancha" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="card-link"
        >
        <div className="card">
          <img 
            src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" 
            alt="Montaña" 
          />
          
          <h3>Senderismo</h3>
          <p>Explora rutas ecológicas y disfruta de paisajes únicos.</p>
        </div>
        </a>

        {/* Camping */}
        <a 
          href="http://localhost:5173/#" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="card-link"
        >
        <div className="card">
          <img 
            src="camping.jpeg" 
            alt="Camping" 
          />
          <h3>Camping</h3>
          <p>Noches mágicas bajo las estrellas con todo el equipo incluido.</p>
        </div>
</a>
      </div>
    </section>
  );
}

export default Servicios;
