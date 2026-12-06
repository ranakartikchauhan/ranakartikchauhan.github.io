import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  Briefcase,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
  ChevronDown,
  TrendingUp,
} from "lucide-react";
import { experiences } from "../data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";
import CompanyLogo from "./ui/CompanyLogo";

function TimelineMilestone({ exp, index }) {
  const isLeft = index % 2 === 0;
  const [expanded, setExpanded] = useState(index === 0);
  const visibleBullets = expanded ? exp.bullets : exp.bullets.slice(0, 2);

  return (
    <div className="relative grid grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-0">
      {/* Mobile/Tablet Left Spine Node */}
      <div className="lg:hidden absolute left-[19px] top-7 z-20 flex items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 320, damping: 20 }}
          className="relative flex h-5 w-5 items-center justify-center rounded-full bg-[var(--bg-primary)] border-2 border-[var(--accent-primary)] shadow-md shadow-indigo-500/30"
        >
          {exp.type === "Current Role" && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          )}
          <span
            className={`h-2 w-2 rounded-full ${
              exp.type === "Current Role"
                ? "bg-emerald-400"
                : "bg-[var(--accent-secondary)]"
            }`}
          />
        </motion.div>
      </div>

      {/* Left Column (Desktop Card when even, or Period Marker when odd) */}
      <div
        className={`pl-12 lg:pl-0 lg:col-span-5 ${
          isLeft ? "lg:pr-10" : "lg:order-1 lg:pr-10 lg:flex lg:justify-end"
        }`}
      >
        {isLeft ? (
          <MilestoneCard
            exp={exp}
            index={index}
            expanded={expanded}
            setExpanded={setExpanded}
            visibleBullets={visibleBullets}
            direction="left"
          />
        ) : (
          <DesktopPeriodBadge exp={exp} align="right" />
        )}
      </div>

      {/* Center Spine Node + Animated Horizontal Connector (Desktop) */}
      <div className="hidden lg:flex lg:col-span-2 lg:order-2 flex-col items-center justify-start pt-8 relative">
        {/* Horizontal connector line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className={`absolute top-[41px] h-[2px] w-1/2 bg-gradient-to-r from-indigo-500/70 to-cyan-400/70 ${
            isLeft ? "left-0 origin-right" : "right-0 origin-left"
          }`}
        />

        {/* Central Glowing Node */}
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 280, damping: 18 }}
          className="relative z-20 flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] shadow-lg shadow-indigo-500/20"
        >
          {exp.type === "Current Role" && (
            <span className="animate-ping absolute inset-0 rounded-2xl bg-emerald-400/30" />
          )}
          <span className="font-mono text-xs font-bold text-gradient">
            {exp.shortYear}
          </span>
        </motion.div>
      </div>

      {/* Right Column (Desktop Card when odd, or Period Marker when even) */}
      <div
        className={`pl-12 lg:pl-0 lg:col-span-5 lg:order-3 ${
          !isLeft ? "lg:pl-10" : "lg:pl-10 hidden lg:flex lg:justify-start"
        }`}
      >
        {!isLeft ? (
          <MilestoneCard
            exp={exp}
            index={index}
            expanded={expanded}
            setExpanded={setExpanded}
            visibleBullets={visibleBullets}
            direction="right"
          />
        ) : (
          <DesktopPeriodBadge exp={exp} align="left" />
        )}
      </div>
    </div>
  );
}

function DesktopPeriodBadge({ exp, align }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: align === "left" ? 20 : -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, delay: 0.1 }}
      className={`hidden lg:flex flex-col pt-6 ${
        align === "right" ? "items-end text-right" : "items-start text-left"
      }`}
    >
      <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--text-primary)] shadow-sm">
        <Calendar className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
        {exp.period}
      </span>
      <span className="mt-2 inline-flex items-center gap-1 text-xs text-[var(--text-muted)]">
        <MapPin className="h-3.5 w-3.5" />
        {exp.location}
      </span>
      <span className="mt-1.5 font-mono text-[11px] text-[var(--accent-secondary)]">
        {exp.domain}
      </span>
    </motion.div>
  );
}

function MilestoneCard({
  exp,
  index,
  expanded,
  setExpanded,
  visibleBullets,
  direction,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: direction === "left" ? -28 : 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
      className="w-full"
    >
      <SpotlightCard className="p-5 sm:p-6 group">
        {/* Card Header: Logo + Company + Role */}
        <div className="flex items-start gap-4">
          <motion.div
            whileHover={{ rotate: [0, -6, 6, 0], scale: 1.05 }}
            transition={{ duration: 0.4 }}
            className="shrink-0"
          >
            <CompanyLogo id={exp.id} className="h-12 w-12 sm:h-13 sm:w-13" />
          </motion.div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] font-medium text-[var(--accent-secondary)]">
                {exp.domain}
              </span>
              {exp.type === "Current Role" ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  PRESENT
                </span>
              ) : (
                <span className="font-mono text-[11px] text-[var(--text-muted)]">
                  #{String(experiences.length - index).padStart(2, "0")}
                </span>
              )}
            </div>

            <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
              {exp.role}
            </h3>
            <div className="text-sm font-semibold text-[var(--accent-primary)]">
              {exp.company}
            </div>

            {/* Mobile period & location */}
            <div className="mt-2 flex lg:hidden flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1 font-mono">
                <Calendar className="h-3 w-3 text-[var(--accent-primary)]" />
                {exp.period}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" />
                {exp.location}
              </span>
            </div>
          </div>
        </div>

        {/* Impact Metric Pill */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[var(--border-subtle)]">
          <span className="inline-flex items-center gap-1.5 rounded-xl border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-primary)]">
            <Sparkles className="h-3.5 w-3.5" />
            {exp.impactBadge}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-muted)]">
            {exp.type}
          </span>
        </div>

        {/* Animated Bullet List */}
        <ul className="mt-4 space-y-2.5">
          <AnimatePresence initial={false}>
            {visibleBullets.map((bullet, bIdx) => (
              <motion.li
                key={bullet}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
              >
                <CheckCircle2 className="h-4 w-4 mt-1 shrink-0 text-[var(--accent-secondary)]" />
                <span>{bullet}</span>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {/* Expand / Collapse Trigger when > 2 bullets */}
        {exp.bullets.length > 2 && (
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--accent-primary)] hover:underline"
          >
            <span>
              {expanded
                ? "Show fewer details"
                : `Read ${exp.bullets.length - 2} more achievements`}
            </span>
            <motion.span
              animate={{ rotate: expanded ? 180 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </motion.span>
          </button>
        )}

        {/* Tech Stack Tags */}
        <div className="mt-4 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap gap-1.5">
          {exp.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

export default function ExperienceSection() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 80%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const beamScaleY = useTransform(smoothProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="py-20 sm:py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header + Career Arc Pill */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-mono text-[var(--accent-secondary)] mb-3">
              <Briefcase className="h-3.5 w-3.5" />
              CAREER JOURNEY • 2023 – PRESENT
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Interactive <span className="text-gradient">Work Experience</span>
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
              4+ years evolving from MERN Stack Engineer to leading enterprise healthcare AI workflows and high-concurrency architectures.
            </p>
          </motion.div>

          {/* Growth Trajectory Indicator */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-xs font-mono text-[var(--text-secondary)] w-fit"
          >
            <TrendingUp className="h-4 w-4 text-emerald-500 shrink-0" />
            <span>Intern (2023)</span>
            <span className="text-[var(--text-muted)]">→</span>
            <span>Senior Exec</span>
            <span className="text-[var(--text-muted)]">→</span>
            <span className="font-semibold text-[var(--accent-primary)]">
              Delivery L3 • AI
            </span>
          </motion.div>
        </div>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative">
          {/* Static Background Spine Track (Mobile Left / Desktop Center) */}
          <div
            aria-hidden="true"
            className="absolute top-6 bottom-6 left-[28px] lg:left-1/2 lg:-translate-x-1/2 w-[2px] rounded-full bg-[var(--border-subtle)]"
          />

          {/* Scroll-Linked Illuminated Gradient Beam */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: beamScaleY }}
            className="origin-top absolute top-6 bottom-6 left-[28px] lg:left-1/2 lg:-translate-x-1/2 w-[3px] rounded-full bg-gradient-to-b from-emerald-400 via-indigo-500 to-cyan-400 shadow-[0_0_16px_rgba(99,102,241,0.55)]"
          />

          {/* Milestones Stack */}
          <div className="space-y-10 lg:space-y-14">
            {experiences.map((exp, index) => (
              <TimelineMilestone key={exp.id} exp={exp} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
