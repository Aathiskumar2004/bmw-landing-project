import React from "react";
import Navbar from "./Components/Navbar";
import HeroSection from "./Components/HeroSection";
import CarProcessing from "./Components/CarProcessing";
import CarCollection from "./Components/CarCollection";
import Footer from "./Components/Footer";
import "./index.css";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <CarProcessing />
      <CarCollection />
      <Footer />
    </>
  );
}

export default App;
