"use client";

import React from "react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { portfolioConfig } from "@/config";

export function AboutSection() {
  const { personalProfile } = portfolioConfig;

  return (
    <Section
      id="about"
      spacing="default"
      className="border-t border-[var(--border)] relative overflow-hidden"
    >
      <Container size="default">

        {/* Section Heading */}
        <SectionHeading
          eyebrow="01 / ABOUT"
          title="About Me"
          description="My technical interests, engineering mindset and approach to practical problem-solving."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* Left Column: Personal Narrative */}
          <div className="lg:col-span-7 space-y-6">

            <div className="p-8 sm:p-10 rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] card-engineering space-y-5 text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed font-medium">

              <p className="text-[var(--text-primary)] font-semibold">
                {personalProfile.aboutText}
              </p>

              <p className="text-sm sm:text-base text-[var(--text-muted)]">
                I enjoy investigating how different algorithms and
                architectures behave, exploring their limitations,
                and identifying opportunities to improve their performance.
              </p>

              {/* Engineering Focus Cards */}
              <div className="pt-4 border-t border-[var(--border-subtle)] grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">

                <div className="p-3 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)]">
                  <span className="text-emerald-400 font-bold block mb-1">
                    Curiosity
                  </span>

                  <span className="text-[var(--text-muted)]">
                    Understanding complex problems and model behaviour
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)]">
                  <span className="text-cyan-400 font-bold block mb-1">
                    Reliability
                  </span>

                  <span className="text-[var(--text-muted)]">
                    Improving generalization and prediction quality
                  </span>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)]">
                  <span className="text-purple-400 font-bold block mb-1">
                    Efficiency
                  </span>

                  <span className="text-[var(--text-muted)]">
                    Exploring efficient and practical model architectures
                  </span>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Machine Learning Workflow */}
          <div
            className="lg:col-span-5 flex justify-center relative select-none"
          >

            <div className="w-full max-w-sm rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] p-7 card-engineering relative overflow-hidden">

              {/* Corner Glow Accent */}
              <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[var(--primary-accent)]/15 blur-2xl pointer-events-none" />

              {/* Card Title */}
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-[var(--border-subtle)]">

                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-indigo-400 animate-pulse" />

                  <span className="text-xs font-mono font-extrabold text-[var(--text-primary)] uppercase tracking-wider">
                    Machine Learning Workflow
                  </span>
                </div>

              </div>

              <div className="space-y-3 font-mono text-xs">

                {/* Node 1: DATA */}
                <div className="p-4 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] flex items-center justify-between hover:border-emerald-400 transition-colors">

                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
                      01
                    </span>

                    <div>
                      <span className="font-black text-[var(--text-primary)] block text-sm">
                        DATA
                      </span>

                      <span className="text-[11px] text-[var(--text-muted)]">
                        Preprocessing & Feature Engineering
                      </span>
                    </div>
                  </div>

                </div>

                <div className="text-center text-[var(--primary-accent)] font-black text-sm">
                  ↓
                </div>

                {/* Node 2: MODEL */}
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-between hover:border-indigo-400 transition-colors">

                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-indigo-500 text-white font-bold flex items-center justify-center text-xs shadow-sm">
                      02
                    </span>

                    <div>
                      <span className="font-black text-[var(--text-primary)] block text-sm">
                        MODEL
                      </span>

                      <span className="text-[11px] text-indigo-300 font-medium">
                        Training & Optimization
                      </span>
                    </div>
                  </div>

                </div>

                <div className="text-center text-[var(--primary-accent)] font-black text-sm">
                  ↓
                </div>

                {/* Node 3: EVALUATION */}
                <div className="p-4 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] flex items-center justify-between hover:border-purple-400 transition-colors">

                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center text-xs">
                      03
                    </span>

                    <div>
                      <span className="font-black text-[var(--text-primary)] block text-sm">
                        EVALUATION
                      </span>

                      <span className="text-[11px] text-[var(--text-muted)]">
                        Performance Metrics & Validation
                      </span>
                    </div>
                  </div>

                </div>

                <div className="text-center text-[var(--secondary-accent)] font-black text-sm">
                  ↓
                </div>

                {/* Node 4: APPLICATION */}
                <div className="p-4 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] flex items-center justify-between hover:border-cyan-400 transition-colors">

                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-xs">
                      04
                    </span>

                    <div>
                      <span className="font-black text-[var(--text-primary)] block text-sm">
                        APPLICATION
                      </span>

                      <span className="text-[11px] text-[var(--text-muted)]">
                        Interactive ML Applications
                      </span>
                    </div>
                  </div>

                </div>

              </div>

              {/* Workflow Footer */}
              <div className="mt-6 pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                <span>Core Philosophy</span>

                <span className="text-[var(--text-primary)] font-bold">
                  Applied Machine Learning
                </span>
              </div>

            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
}