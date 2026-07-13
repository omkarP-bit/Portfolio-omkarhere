"use client";

import { useEffect, useRef } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Stack from "@/components/Stack";
import Badges from "@/components/Badges";
import Contact from "@/components/Contact";
import { ScrollProgress, SectionIndicator } from "@/components/SectionIndicator";

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const stars: { x: number; y: number; size: number; speed: number }[] = [];
    for (let i = 0; i < 120; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.3 + 0.05,
      });
    }

    let raf: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.y -= s.speed;
        if (s.y < 0) { s.y = canvas.height; s.x = Math.random() * canvas.width; }
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(17,17,17,0.25)";
        ctx.fill();
      }
      raf = requestAnimationFrame(animate);
    };
    animate();
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <>
      <canvas id="starfield" ref={canvasRef} />
      <ScrollProgress />
      <SectionIndicator />
      <Nav />
      <main>
        <Hero />
        <div className="hazard-bar" />
        <Work />
        <div className="hazard-bar" />
        <About />
        <div className="hazard-bar" />
        <Stack />
        <div className="hazard-bar" />
        <Badges />
        <div className="hazard-bar" />
        <Contact />
      </main>
    </>
  );
}
