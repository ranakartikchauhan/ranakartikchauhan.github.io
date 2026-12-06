import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Copy,
  Check,
  Download,
  Github,
  Linkedin,
  MapPin,
  Sparkles,
  Terminal,
  Cpu,
  Database,
  Zap,
} from "lucide-react";
import { profile } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";

export default function Hero() {
  const { theme } = useTheme();
  const [roleIndex, setRoleIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % profile.roles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const scrollToProjects = () => {
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 sm:pt-36 sm:pb-24 overflow-hidden"
    >
      {/* Ambient Radial Aura Blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full blur-[130px] opacity-35"
        style={{ background: "var(--accent-primary)" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-1/5 h-[360px] w-[360px] rounded-full blur-[130px] opacity-25"
        style={{ background: "var(--accent-secondary)" }}
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Pitch & Recruiter CTAs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Availability & Location Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                {profile.availability}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)]">
                <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {profile.location} • Remote / Hybrid
              </span>
            </motion.div>

            {/* Name + Animated Role Ticker */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="space-y-3"
            >
              <div className="flex items-center gap-2 font-mono text-sm text-[var(--accent-secondary)]">
                <Sparkles className="h-4 w-4" />
                <span>Hi, I&apos;m {profile.name}</span>
                <span className="text-[var(--text-muted)]">/</span>
                <div className="relative h-5 overflow-hidden min-w-[230px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={profile.roles[roleIndex]}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="absolute left-0 font-semibold text-[var(--text-primary)]"
                    >
                      {profile.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight leading-[1.08] text-[var(--text-primary)]">
                Engineering{" "}
                <span className="text-gradient">scalable web systems</span> &amp;{" "}
                autonomous AI workflows.
              </h1>
            </motion.div>

            {/* Concise Recruiter Summary */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-2xl"
            >
              {profile.summary}
            </motion.p>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={scrollToProjects}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-shadow"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={profile.resumeUrl}
                download="Kartik_Chauhan_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                <Download className="h-4 w-4 text-[var(--accent-primary)]" />
                Download Resume
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-4 py-3 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-500 font-medium">Copied Email!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{profile.email}</span>
                  </>
                )}
              </motion.button>
            </motion.div>

            {/* Quick Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-4 pt-2 text-xs font-medium text-[var(--text-muted)]"
            >
              <span>Connect:</span>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
              <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
              <span className="hidden sm:inline font-mono text-[11px]">
                B.Tech CSE • PTU (2019–2023)
              </span>
            </motion.div>
          </div>

          {/* Right Column: Interactive Engineer & System Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="glass-card rounded-3xl p-5 sm:p-6 relative overflow-hidden">
              {/* Top Window Controls + Live Status */}
              <div className="flex items-center justify-between pb-4 border-b border-[var(--border-subtle)]">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  <span className="ml-2 font-mono text-[11px] text-[var(--text-muted)]">
                    kartik.config.ts
                  </span>
                </div>
                <span className="rounded-full bg-indigo-500/10 border border-indigo-500/25 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-primary)]">
                  PROD READY
                </span>
              </div>

              {/* Profile Header */}
              <div className="flex items-center gap-4 py-5">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-indigo-500 via-cyan-400 to-emerald-400 opacity-75 blur-sm" />
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="relative h-20 w-20 rounded-2xl object-cover border border-white/20 bg-[var(--bg-elevated)]"
                  />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {profile.name}
                  </h2>
                  <p className="text-xs font-medium text-[var(--accent-secondary)]">
                    Associate Delivery L3 @ SmartData
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    MERN • Next.js • LangGraph • RAG • AWS
                  </p>
                </div>
              </div>

              {/* Animated Architecture Pipeline Preview */}
              <div
                className="rounded-2xl p-4 border border-[var(--border-subtle)] space-y-3"
                style={{ background: "var(--code-bg)" }}
              >
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="flex items-center gap-1.5">
                    <Terminal className="h-3.5 w-3.5 text-indigo-400" />
                    Agentic + Full-Stack Flow
                  </span>
                  <span className="text-emerald-500">● 99.9% Uptime</span>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { icon: Cpu, label: "LangGraph", sub: "Agents" },
                    { icon: Database, label: "RAG + DB", sub: "-40% Latency" },
                    { icon: Zap, label: "MERN API", sub: "1K+ Users" },
                  ].map((node, i) => (
                    <motion.div
                      key={node.label}
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        duration: 3,
                        repeat: Infinity,
                        delay: i * 0.45,
                        ease: "easeInOut",
                      }}
                      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-center"
                    >
                      <node.icon className="h-4 w-4 mx-auto mb-1 text-[var(--accent-primary)]" />
                      <div className="text-[11px] font-semibold text-[var(--text-primary)]">
                        {node.label}
                      </div>
                      <div className="font-mono text-[9px] text-[var(--text-muted)]">
                        {node.sub}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Mini Code Snippet */}
                <pre className="font-mono text-[11px] leading-relaxed text-[var(--text-secondary)] overflow-x-auto pt-1">
                  <code>
                    <span className={theme === "dark" ? "text-indigo-400" : "text-indigo-700 font-semibold"}>const</span> engineer = {"{\n"}
                    {"  "}focus: [<span className={theme === "dark" ? "text-emerald-400" : "text-emerald-700 font-medium"}>&quot;Full-Stack&quot;</span>, <span className={theme === "dark" ? "text-cyan-400" : "text-sky-700 font-medium"}>&quot;Agentic AI&quot;</span>],{"\n"}
                    {"  "}impact: <span className={theme === "dark" ? "text-amber-400" : "text-amber-700 font-medium"}>&quot;40% faster DB &amp; 70% AI automation&quot;</span>{"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

