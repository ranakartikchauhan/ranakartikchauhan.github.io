import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  ExternalLink,
  Github,
  ArrowUpRight,
  X,
  CheckCircle2,
  Cpu,
  Terminal,
  AudioLines,
  BarChart3,
  Compass,
  Car,
  Globe2,
  BriefcaseBusiness,
} from "lucide-react";
import { projects } from "../data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";

const categories = ["All", "AI & Agentic", "Full-Stack", "Open Source & Tools"];

function getProjectImage(imgName) {
  if (!imgName) return null;
  try {
    return new URL(`../Assets/Projects/${imgName}`, import.meta.url).href;
  } catch {
    return null;
  }
}

function ArchitecturalPreview({ type, title }) {
  const configs = {
    agentic: {
      icon: Cpu,
      badge: "LangGraph • RAG • Multimodal",
      nodes: ["Story Agent", "RAG Vector DB", "Image + Audio Gen"],
    },
    terminal: {
      icon: Terminal,
      badge: "CLI / Open Source Package",
      nodes: ["Parse Schema", "Generate CRUD", "Swagger Docs"],
    },
    audio: {
      icon: AudioLines,
      badge: "AI Speech & Diagnostics",
      nodes: ["Audio Stream", "AI Evaluator", "Proficiency Score"],
    },
    dashboard: {
      icon: BarChart3,
      badge: "Enterprise HR Suite",
      nodes: ["Candidates", "Attendance", "Leave Workflow"],
    },
    travel: {
      icon: Compass,
      badge: "Smart Routing • Socket.io • Stripe",
      nodes: ["Route Planner", "Live Threads", "Stripe Checkout"],
    },
    rideway: {
      icon: Car,
      badge: "AI Aadhaar OCR • Razorpay • Maps",
      nodes: ["Fleet Search", "Tesseract KYC", "Razorpay Pay"],
    },
    xplorevo: {
      icon: Globe2,
      badge: "AutoNodeAPI • Socket.io • Swagger",
      nodes: ["Tour Packages", "Ambassadors", "Live Alerts"],
    },
    servicebook: {
      icon: BriefcaseBusiness,
      badge: "Marketplace • Admin • Mobile App",
      nodes: ["Worker Booking", "Admin Portal", "Escrow Pay"],
    },
  };
  const cfg = configs[type] || configs.terminal;
  const Icon = cfg.icon;

  return (
    <div
      className="relative h-48 w-full overflow-hidden border-b border-[var(--border-subtle)] p-4 flex flex-col justify-between"
      style={{ background: "var(--code-bg)" }}
    >
      <div
        aria-hidden="true"
        className="absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl opacity-30"
        style={{ background: "var(--accent-primary)" }}
      />
      <div className="relative z-10 flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--accent-secondary)]">
          <Icon className="h-3.5 w-3.5" />
          {cfg.badge}
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-3 gap-2 my-auto py-2">
        {cfg.nodes.map((node, i) => (
          <div
            key={node}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 text-center"
          >
            <div className="font-mono text-[10px] text-[var(--accent-primary)] mb-0.5">
              0{i + 1}
            </div>
            <div className="text-[11px] font-semibold text-[var(--text-primary)] leading-tight">
              {node}
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 font-mono text-[10px] text-[var(--text-muted)] truncate">
        // {title}
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header + Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-mono text-[var(--accent-secondary)] mb-3">
              <Layers className="h-3.5 w-3.5" />
              SELECTED WORK
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Featured <span className="text-gradient">Projects &amp; Systems</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              Agentic AI pipelines, open-source developer tools, and full-stack platforms built for scale.
            </p>
          </motion.div>

          {/* Animated Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 w-fit">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-xl transition-colors ${
                    active
                      ? "text-white"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-sm"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, idx) => {
              const imgSrc = getProjectImage(project.imgName);
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                >
                  <SpotlightCard className="h-full flex flex-col group">
                    {/* Media Header */}
                    {imgSrc ? (
                      <div className="relative h-48 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                        <img
                          src={imgSrc}
                          alt={project.title}
                          loading="lazy"
                          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                        <span className="absolute bottom-3 left-3 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 px-2.5 py-1 font-mono text-[11px] font-medium text-white">
                          {project.impact}
                        </span>
                      </div>
                    ) : (
                      <ArchitecturalPreview
                        type={project.visualType}
                        title={project.subtitle}
                      />
                    )}

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                          {project.category}
                        </span>
                        {!imgSrc && (
                          <span className="rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent-primary)]">
                            {project.impact}
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                        {project.title}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] line-clamp-3 flex-1">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.tech.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-secondary)]"
                          >
                            {t}
                          </span>
                        ))}
                        {project.tech.length > 5 && (
                          <span className="rounded-md px-1.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            +{project.tech.length - 5}
                          </span>
                        )}
                      </div>

                      {/* Card Footer Actions */}
                      <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                        <button
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent-primary)] hover:underline"
                        >
                          Architecture &amp; Impact
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>

                        <div className="flex items-center gap-2">
                          {project.ghLink && (
                            <a
                              href={project.ghLink}
                              target="_blank"
                              rel="noreferrer"
                              title="View Source on GitHub"
                              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                            >
                              <Github className="h-3.5 w-3.5" />
                            </a>
                          )}
                          {project.demoLink && (
                            <a
                              href={project.demoLink}
                              target="_blank"
                              rel="noreferrer"
                              title="Open Live Demo"
                              className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-strong)] px-2.5 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                            >
                              Live
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Project Architecture Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] p-6 sm:p-8 pb-8 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-medium text-[var(--accent-secondary)]">
                    {selectedProject.category} • {selectedProject.impact}
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[var(--text-primary)]">
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)]">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close project details"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                {selectedProject.description}
              </p>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-3">
                  Key Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {selectedProject.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)]"
                    >
                      <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0 text-[var(--accent-primary)]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6">
                <h4 className="font-mono text-xs uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                  Tech Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-[var(--border-subtle)] flex flex-wrap gap-3">
                {selectedProject.ghLink && (
                  <a
                    href={selectedProject.ghLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub Repository
                  </a>
                )}
                {selectedProject.demoLink && (
                  <a
                    href={selectedProject.demoLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-md"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open Live App
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

