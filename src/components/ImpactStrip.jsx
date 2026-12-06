import React from "react";
import { impactMetrics } from "../data/portfolioData";
import SpotlightCard from "./ui/SpotlightCard";

export default function ImpactStrip() {
  return (
    <section className="py-4 sm:py-6">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {impactMetrics.map((item, idx) => (
            <SpotlightCard key={item.label} delay={idx * 0.06} className="p-5">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-gradient">
                {item.value}
              </div>
              <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                {item.label}
              </div>
              <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                {item.detail}
              </div>
            </SpotlightCard>
          ))}
        </div>
      </div>
    </section>
  );
}

