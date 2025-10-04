import React, { useState } from "react";
import "./Galeria.css";

function Gallery() {
  const [imagenSeleccionada, setImagenSeleccionada] = useState(null);

  const images = [
    { src: "lago.jpg", alt: "Lago de Tota - Lancha" },
    { src: "lago2.jpg", alt: "Montañas alrededor del Lago de Tota" },
    { src: "playablanca.webp", alt: "Playa Blanca - Lago de Tota" },
    { src: "atardecer.jpg", alt: "Atardecer en el Lago de Tota" },
    { src: "camping.jpeg", alt: "Camping en el Lago de Tota" },
    { src: "naturalesa.jpg", alt: "Naturaleza en Boyacá" },
  ];

  return (
    <section id="galeria" className="gallery">
      <h2>📸 Galería del Lago de Tota</h2>
      <div className="gallery-grid">
        {images.map((img, index) => (
          <div
            key={index}
            className="gallery-item"
            onClick={() => setImagenSeleccionada(img.src)}
          >
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>

      {/* Modal de imagen ampliada */}
      {imagenSeleccionada && (
        <div className="modal" onClick={() => setImagenSeleccionada(null)}>
          <span className="cerrar">&times;</span>
          <img src={imagenSeleccionada} alt="Vista ampliada" className="modal-img" />
        </div>
      )}
    </section>
  );
}

export default Gallery;
