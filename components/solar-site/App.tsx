"use client";

import { useLocale } from "./LocaleProvider";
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
import Report from "./components/Report";
import Footer from "./components/Footer";

export default function App() {
  const { t } = useLocale();

  return (
    <div className="min-h-screen bg-night-950 font-body text-sand-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-solar-400 focus:px-5 focus:py-3 focus:text-sm focus:font-bold focus:text-night-950 focus:outline-none focus:ring-2 focus:ring-night-950"
      >
        {t("تجاوز إلى المحتوى")}
      </a>
      <Preloader />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none">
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
        <Report />
      </main>
      <Footer />
    </div>
  );
}
