import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Contacto from "./components/Contacto";
import Galeria from "./components/Galeria";
import Servicios from "./components/Servicios";
import WhatsAppButton from "./components/WhatsAppButton";
import Mapa from "./components/Mapa";

function App() {
  return (
    <>
      <Header />
      <Galeria />
      <Servicios />

      <Contacto />
      <Footer />
      <WhatsAppButton />  
      <Mapa />
      
    </>
  );
}

export default App;
