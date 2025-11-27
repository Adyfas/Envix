"use client";
import { useEffect } from "react";
import FooterEnvix from "./components/FooterEnvix";
import HeroHomeEnvix from "./components/home/HeroHomeEnvix";
import NavbarEnvix from "./components/NavbarEnvix";
import Lenis from "lenis";
import WasteIssue from "./components/home/WasteIssue";
import PurposeEnvix from "./components/home/PurposeEnvix";
import LearnEnvix from "./components/home/LearnEnvix";

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }, []);
  return (
    <main className="min-h-screen bg-white max-w-7xl mx-auto">
      <NavbarEnvix />
      <HeroHomeEnvix />
      <WasteIssue />
      <PurposeEnvix />
      <LearnEnvix />
      <FooterEnvix />
    </main>
  );
}
