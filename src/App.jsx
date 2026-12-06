import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ImpactStrip from "./components/ImpactStrip";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import SkillsAndActivitySection from "./components/SkillsAndActivitySection";
import ResumeAndContactSection from "./components/ResumeAndContactSection";
import Footer from "./components/Footer";

function PortfolioShell() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="relative min-h-screen bg-engineering-grid">
      {/* Top Scroll Progress Indicator */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400"
      />

      <Navbar />

      <main>
        <Hero />
        <ImpactStrip />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsAndActivitySection />
        <ResumeAndContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <PortfolioShell />
    </ThemeProvider>
  );
}
