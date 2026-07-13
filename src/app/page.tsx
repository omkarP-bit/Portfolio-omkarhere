"use client";

import dynamic from "next/dynamic";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Badges from "@/components/Badges";
import Contact from "@/components/Contact";
import Cursor from "@/components/Cursor";
import { ScrollProgress, SectionIndicator } from "@/components/SectionIndicator";

const Scene3D = dynamic(() => import("@/components/Scene3D"), { ssr: false });

export default function Home() {
  return (
    <>
      {/* Background layers */}
      <Scene3D />
      <div className="grain" />
      <div className="grid-bg" />
      <div className="vignette" />
      <div className="scanlines" />
      <div className="crt-sweep" />

      {/* UI */}
      <ScrollProgress />
      <SectionIndicator />
      <Cursor />
      <Nav />

      <main>
        <Hero />
        <Marquee />
        <Work />
        <About />
        <Stack />
        <Badges />
        <Contact />
      </main>
    </>
  );
}
