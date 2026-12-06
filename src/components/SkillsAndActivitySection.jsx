import React from "react";
import { motion } from "framer-motion";
import GitHubCalendar from "react-github-calendar";
import { Cpu, GraduationCap, GitBranch, Code2 } from "lucide-react";
import { skillCategories, education } from "../data/portfolioData";
import { useTheme } from "../context/ThemeContext";
import SpotlightCard from "./ui/SpotlightCard";

const marqueeItems = [
  "LangGraph",
  "LangChain",
  "RAG Pipelines",
  "OpenAI API",
  "Gemini API",
  "React.js",
  "Next.js",
  "Node.js",
  "TypeScript",
  "MongoDB",
  "Socket.io",
  "AWS",
  "Docker",
  "Kubernetes",
  "Pinecone",
  "ChromaDB",
];

export default function SkillsAndActivitySection() {
  const { theme } = useTheme();

  return (
    <section id="skills" className="py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5 }}
          className="mb-12 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-mono text-[var(--accent-secondary)] mb-3">
            <Cpu className="h-3.5 w-3.5" />
            TECHNICAL ARSENAL
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
            Skills, Architecture &amp; <span className="text-gradient">Tooling</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
            Full-stack MERN engineering paired with production AI orchestration, vector retrieval, and cloud DevOps.
          </p>
        </motion.div>

        {/* Infinite Tech Marquee Ribbon */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] py-3">
          <div className="animate-marquee flex items-center gap-3 px-3">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap"
              >
                <Code2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                {item}
              </span>
            ))}
          </div>
        </div>

        {/* 3-Column Skills Bento */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {skillCategories.map((cat, idx) => (
            <SpotlightCard key={cat.id} delay={idx * 0.08} className="p-6">
              <div
                className={`h-1 w-12 rounded-full bg-gradient-to-r ${cat.accent} mb-4`}
              />
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                {cat.title}
              </h3>
              <p className="mt-1 text-xs text-[var(--text-muted)]">
                {cat.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2 }}
                    className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Education + Live GitHub Contributions Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Education Card */}
          <SpotlightCard className="lg:col-span-4 p-6 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] text-[var(--accent-primary)] mb-4">
                <GraduationCap className="h-3.5 w-3.5" />
                EDUCATION
              </div>
              <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                {education.institution}
              </h3>
              <p className="mt-1 text-sm font-medium text-[var(--accent-secondary)]">
                {education.degree}
              </p>
              <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">
                {education.period}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
              <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)] mb-2.5">
                Core Coursework
              </div>
              <div className="flex flex-wrap gap-1.5">
                {education.highlights.map((h) => (
                  <span
                    key={h}
                    className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2 py-1 text-xs text-[var(--text-secondary)]"
                  >
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>

          {/* GitHub Contributions Calendar */}
          <SpotlightCard className="lg:col-span-8 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1 font-mono text-[11px] text-[var(--accent-secondary)]">
                <GitBranch className="h-3.5 w-3.5" />
                GITHUB ACTIVITY
              </div>
              <a
                href="https://github.com/ranakartikchauhan"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-xs text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors"
              >
                @ranakartikchauhan ↗
              </a>
            </div>

            <div className="overflow-x-auto pb-2 text-[var(--text-secondary)]">
              <GitHubCalendar
                username="ranakartikchauhan"
                colorScheme={theme}
                blockSize={9.5}
                blockMargin={3}
                fontSize={11}
                theme={{
                  light: ["#e2e8f0", "#a5b4fc", "#818cf8", "#6366f1", "#4338ca"],
                  dark: ["#161b28", "#312e81", "#4338ca", "#6366f1", "#22d3ee"],
                }}
              />
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

