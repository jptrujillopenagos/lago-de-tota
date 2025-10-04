import React from "react";
import "./Footer.css";  

import { FaFacebook, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Info negocio */}
        <div className="footer-section">
          <h3>🌴 Turismo Lago de Tota 🌊</h3>
          <p>Explora, sueña y vive experiencias únicas en Boyacá.</p>
        </div>

        {/* Enlaces rápidos */}
        <div className="footer-section">
          <h4>Enlaces</h4>
          <ul>
            <li><a href="#">Inicio</a></li>
            <li><a href="#">Servicios</a></li>
            <li><a href="#">Contacto</a></li>
          </ul>
        </div>

        {/* Contacto */}
        <div className="footer-section">
          <h4>Contacto</h4>
          <p>📍 Aquitania, Boyacá</p>
          <p>📞 +573118631115</p>
          <p>✉️ info@turismolagodetota.com</p>
        </div>

        {/* Redes Sociales */}
        <div className="footer-section social">
          <h4>Síguenos</h4>
          <div className="social-icons">
            <a href="https://web.facebook.com/" target="_blank" rel="noreferrer">
              <FaFacebook />
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              <FaInstagram />
            </a>
            
          </div>
        </div>
      </div>

      {/* Créditos */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Turismo Lago de Tota. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;
