import React from "react";
import "./Contacto.css";

function Contacto() {
  return (
    <section id="contacto" className="contact">
      <div className="contact-container">
        <h2>📩 Contáctanos</h2>
        <p>
          ¿Quieres vivir una experiencia inolvidable en el Lago de Tota?  
          Escríbenos y te ayudaremos a reservar tu próxima aventura.
        </p>

        <a
          href="https://wa.me/573118631115"
          target="_blank"
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
            alt="WhatsApp"
          />
          <span>Chatea por WhatsApp</span>
        </a>
      </div>
    </section>
  );
}

export default Contacto;
