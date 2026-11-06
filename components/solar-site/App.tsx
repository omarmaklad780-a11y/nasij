"use client";

import MapSection from "./components/MapSection";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Concept from "./components/Concept";
import DataSources from "./components/DataSources";
import Criteria from "./components/Criteria";
import EgyptGlobe from "./components/EgyptGlobe";
import StackedMaps from "./components/StackedMaps";
import MapsGallery from "./components/MapsGallery";
import Comparison from "./components/Comparison";
import ModelBuilder from "./components/ModelBuilder";
import Team from "./components/Team";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-night-950 font-body text-sand-100">
      <Preloader />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Concept />
        <DataSources />
        <Criteria />
        <EgyptGlobe />
        <StackedMaps />
        <MapsGallery />
        <MapSection />
        <Comparison />
        <ModelBuilder />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
