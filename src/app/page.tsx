import { Suspense } from "react";
import Header from "../components/landing/Header";
import Hero from "../components/landing/Hero";
import HowitWorks from "../components/landing/HowitWorks";
import WhatToAsk from "../components/landing/WhatToAsk";
import PricingSection from "../components/landing/PricingSection";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { isAdminUser } from "../lib/admin";

// Reads the Clerk session at request time, so it renders inside <Suspense>
// and the rest of the landing page can still be prerendered.
async function RedirectIfSignedIn() {
  const user = await currentUser();
  if (user) redirect(isAdminUser(user) ? "/admin" : "/dashboard");
  return null;
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Suspense fallback={null}>
        <RedirectIfSignedIn />
      </Suspense>
      <Header />
      <Hero />
      <HowitWorks />
      <WhatToAsk />
      <PricingSection />
      <CTA />
      <Footer />
    </div>
  );
}
