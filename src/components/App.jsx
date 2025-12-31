import React from "react";
import Navbar from "./Navbar.jsx";
import Hero from "./AdvancedHero.jsx";
import Features from "./Features.jsx";
import SocialProof from "./SocialProof.jsx";
import CTA from "./CTA.jsx";
import Footer from "./Footer.jsx";
import CustomCursor from "./CustomCursor.jsx";

function App() {
  return (
    <div className="relative overflow-hidden">
      <CustomCursor />
      <Navbar />
      <Hero />
      <Features />
      <SocialProof />
      <CTA />
      <Footer />
    </div>
  );
}

export default App;
