import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Download,
  ExternalLink,
  Mail,
  Phone,
  Github,
  Linkedin,
  BookOpen,
  Copy,
  Check,
  Send,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { profile, experiences, education } from "../data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";

export default function ResumeAndContactSection() {
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  const recruiterSummary = `Kartik Chauhan — Full-Stack Software Engineer & Agentic AI Developer (Bengaluru, India)
• 4+ years experience building scalable MERN / Next.js platforms & LangChain/LangGraph RAG pipelines.
• Delivered 20+ production projects; improved DB & API performance by up to 40% and automated content workflows by ~70%.
• Email: ${profile.email} | Phone: ${profile.phone} | Portfolio: ${profile.website} | GitHub: ${profile.github}`;

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(recruiterSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2400);
    } catch {
      // ignore
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <>
      {/* Resume Section */}
      <section id="resume" className="py-20 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-mono text-[var(--accent-secondary)] mb-3">
                <FileText className="h-3.5 w-3.5" />
                CURRICULUM VITAE
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Interactive <span className="text-gradient">Resume</span>
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[var(--text-secondary)]">
                Preview directly below, download the PDF, or copy a 1-click recruiter brief.
              </p>
            </motion.div>

            <div className="flex flex-wrap gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={copySummary}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
              >
                {copiedSummary ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-500" />
                    <span className="text-emerald-500">Copied Recruiter Brief!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[var(--accent-secondary)]" />
                    Copy Recruiter Brief
                  </>
                )}
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={profile.resumeUrl}
                download="Kartik_Chauhan_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </motion.a>
            </div>
          </div>

          <SpotlightCard className="p-5 sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                <FileText className="h-4 w-4 text-[var(--accent-primary)]" />
                <span>KartikResume.pdf</span>
                <span className="text-[var(--border-strong)]">•</span>
                <span>ATS-Friendly 1-Page Format</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowPdfPreview((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                >
                  {showPdfPreview ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5 text-[var(--accent-secondary)]" />
                      Show Structured View
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Load Interactive PDF
                    </>
                  )}
                </button>
                <a
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-primary)] hover:underline"
                >
                  Open Fullscreen
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {showPdfPreview ? (
              <div className="mt-4 overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-white">
                <iframe
                  src={`${profile.resumeUrl}#view=FitH`}
                  title="Kartik Chauhan Resume"
                  className="h-[580px] sm:h-[720px] w-full"
                />
              </div>
            ) : (
              <div className="mt-5 grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 space-y-4">
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    Career Snapshot
                  </h3>
                  <div className="space-y-3">
                    {experiences.slice(0, 4).map((exp) => (
                      <div
                        key={exp.id}
                        className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-3.5 flex flex-wrap items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-semibold text-[var(--text-primary)]">
                            {exp.role}
                          </div>
                          <div className="text-xs text-[var(--accent-secondary)]">
                            {exp.company} • {exp.location}
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-[var(--text-muted)]">
                          {exp.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-5">
                  <div className="space-y-3">
                    <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                      Key Highlights
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      <li>• 4+ years Full-Stack (MERN, Next.js, TypeScript) &amp; Agentic AI (LangGraph, LangChain, RAG).</li>
                      <li>• Cut backend overhead by ~35% &amp; MongoDB query latency by 40%.</li>
                      <li>• Built multi-agent content pipelines saving ~70% manual effort.</li>
                      <li>• {education.degree} — {education.institution} ({education.period}).</li>
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap gap-2.5">
                    <button
                      onClick={() => setShowPdfPreview(true)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                      Preview PDF Inline
                    </button>
                    <a
                      href={profile.resumeUrl}
                      download="Kartik_Chauhan_Resume.pdf"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-2.5 text-xs font-semibold text-white"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </a>
                  </div>
                </div>
              </div>
            )}
          </SpotlightCard>
        </div>
      </section>

      {/* Contact / Hire Me Section */}
      <section id="contact" className="py-20 sm:py-24 scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SpotlightCard className="p-8 sm:p-12 relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full blur-[110px] opacity-30"
              style={{ background: "var(--accent-primary)" }}
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-500">
                  <Sparkles className="h-3.5 w-3.5" />
                  LET&apos;S BUILD SOMETHING IMPACTFUL
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)]">
                  Looking for a Full-Stack &amp;{" "}
                  <span className="text-gradient">Agentic AI Engineer</span>?
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)] max-w-xl">
                  I&apos;m open to full-time engineering roles, AI system architecture collaborations, and impactful product teams in Bengaluru or Remote. Reach out directly — I reply quickly.
                </p>

                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={`mailto:${profile.email}?subject=Opportunity%20for%20Kartik%20Chauhan`}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:opacity-95 transition-opacity"
                  >
                    <Send className="h-4 w-4" />
                    Send Email
                  </a>

                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:border-[var(--accent-primary)] transition-colors"
                  >
                    <Phone className="h-4 w-4 text-emerald-500" />
                    WhatsApp / Call
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-3">
                {/* Email Card */}
                <button
                  onClick={copyEmail}
                  className="w-full flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-4 text-left hover:border-[var(--accent-primary)] transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-[var(--accent-primary)]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-mono text-[11px] text-[var(--text-muted)]">
                        EMAIL (CLICK TO COPY)
                      </div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] truncate">
                        {profile.email}
                      </div>
                    </div>
                  </div>
                  {copiedEmail ? (
                    <Check className="h-4 w-4 shrink-0 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[var(--text-muted)]" />
                  )}
                </button>

                {/* Phone Card */}
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, "")}`}
                  className="w-full flex items-center gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] p-4 hover:border-[var(--accent-secondary)] transition-colors"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-[var(--accent-secondary)]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      PHONE / WHATSAPP
                    </div>
                    <div className="text-sm font-semibold text-[var(--text-primary)]">
                      {profile.phone}
                    </div>
                  </div>
                </a>

                {/* Social Links Row */}
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] py-3 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Linkedin className="h-4 w-4 text-sky-500" />
                    LinkedIn
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] py-3 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                  <a
                    href={profile.blog}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-pill)] py-3 text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
                  >
                    <BookOpen className="h-4 w-4 text-amber-500" />
                    Blog
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </>
  );
}

