import Header from "../components/landing/Header";
import Hero from "../components/landing/Hero";
import HowitWorks from "../components/landing/HowitWorks";
import WhatToAsk from "../components/landing/WhatToAsk";
import PricingSection from "../components/landing/PricingSection";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero/>
      <HowitWorks/>
      <WhatToAsk/>
      <PricingSection/>
      <CTA/>
      <Footer/>
    </div>
  );
}
