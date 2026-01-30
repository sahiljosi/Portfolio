 import React from "react";
 import Navbar from "./Components/Navbar";
 import Hero from "./Components/Hero";
 import Languages from "./Components/Languages";
 import Footer from "./Components/Footer";

function App() {
  return (
    <div className="font-sans">
      <Navbar />
      <Hero />
      <Languages />
      <Footer />
    </div>
  );
}

export default App;
