export default function Mapa() {
  return (
    <section style={{ padding: "2rem" }}>
      <h2>📍 Nuestra Ubicación</h2>
      <p>Encuéntranos en el Lago de Tota, Boyacá:</p>

      {/* Botón para abrir en Google Maps */}
      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <a
          href="https://www.google.com/maps/dir/?api=1&destination=5.567294, -72.884342"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            backgroundColor: "#34A853",
            color: "white",
            padding: "10px 20px",
            borderRadius: "8px",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          🚗 Cómo llegar
        </a>
      </div>
    </section>
  );
}
