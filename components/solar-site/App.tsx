"use client";

import dynamic from "next/dynamic";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Concept from "./components/Concept";
import DataSources from "./components/DataSources";
import Criteria from "./components/Criteria";
import StackedMaps from "./components/StackedMaps";
import MapsGallery from "./components/MapsGallery";
import Comparison from "./components/Comparison";
import ModelBuilder from "./components/ModelBuilder";
import Team from "./components/Team";
import Footer from "./components/Footer";

const MapSection = dynamic(() => import("./components/MapSection"), {
  ssr: false,
  loading: () => (
    <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sand-300" role="status">
      جارٍ تحميل الخريطة التفاعلية...
    </div>
  ),
});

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
