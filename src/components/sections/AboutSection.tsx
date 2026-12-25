"use client";

import React from "react";
import { Container, Section, SectionHeading } from "@/components/ui";
import { portfolioConfig } from "@/config";

// Engineering principles
const principles = [
  {
    title: "Problem Solving",
    description:
      "Breaking complex problems into manageable solutions.",
    color: "text-emerald-600 dark:text-emerald-400",
  },
  {
    title: "Reliability",
    description:
      "Developing maintainable and validated solutions.",
    color: "text-cyan-600 dark:text-cyan-400",
  },
  {
    title: "Continuous Learning",
    description:
      "Exploring technologies and expanding technical knowledge.",
    color: "text-purple-600 dark:text-purple-400",
  },
];

// Engineering workflow
const workflowSteps = [
  {
    number: "01",
    title: "UNDERSTAND",
    description: "Problem Analysis & Requirements",
    numberClass:
      "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400",
    cardClass:
      "bg-[var(--surface-secondary)] border-[var(--border)] hover:border-emerald-400",
  },
  {
    number: "02",
    title: "DESIGN",
    description: "Solution Planning & Architecture",
    numberClass:
      "bg-indigo-500 text-white shadow-sm",
    cardClass:
      "bg-indigo-500/10 border-indigo-500/30 hover:border-indigo-400",
  },
  {
    number: "03",
    title: "DEVELOP",
    description: "Implementation & Model Development",
    numberClass:
      "bg-purple-500/20 text-purple-600 dark:text-purple-400",
    cardClass:
      "bg-[var(--surface-secondary)] border-[var(--border)] hover:border-purple-400",
  },
  {
    number: "04",
    title: "EVALUATE",
    description: "Testing, Validation & Improvement",
    numberClass:
      "bg-cyan-500/20 text-cyan-600 dark:text-cyan-400",
    cardClass:
      "bg-[var(--surface-secondary)] border-[var(--border)] hover:border-cyan-400",
  },
];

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
          description=""
        />

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">

          {/* ================= LEFT COLUMN ================= */}

          <div className="lg:col-span-7">

            <div className="p-6 sm:p-8 lg:p-9 rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] card-engineering space-y-6">

              {/* Personal Introduction */}
              <p className="text-base sm:text-lg leading-relaxed text-[var(--text-primary)] font-medium">
                {personalProfile.aboutText}
              </p>

              {/* Engineering Mindset */}
              <p className="text-base leading-relaxed text-[var(--text-secondary)]">
                I value continuous learning, experimentation and
                understanding how systems work. I focus on developing
                maintainable solutions while improving my technical
                and problem-solving abilities.
              </p>

              {/* Engineering Principles */}
              <div className="pt-5 border-t border-[var(--border-subtle)]">

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">

                  {principles.map((principle) => (
                    <div
                      key={principle.title}
                      className="p-4 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] transition-colors hover:border-[var(--primary-accent)]/50"
                    >

                      <h3
                        className={`text-sm font-bold leading-snug mb-2 ${principle.color}`}
                      >
                        {principle.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {principle.description}
                      </p>

                    </div>
                  ))}

                </div>
              </div>

            </div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}

          <div className="lg:col-span-5 w-full">

            <div className="w-full rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] p-6 sm:p-7 card-engineering relative overflow-hidden">

              {/* Corner Glow Accent */}
              <div
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full bg-[var(--primary-accent)]/15 blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              {/* Workflow Heading */}
              <div className="relative flex items-center gap-3 pb-4 mb-5 border-b border-[var(--border-subtle)]">

                <span
                  className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-pulse shrink-0"
                  aria-hidden="true"
                />

                <h3 className="text-sm font-mono font-extrabold text-[var(--text-primary)] uppercase tracking-wider">
                  Engineering Workflow
                </h3>

              </div>

              {/* Workflow Steps */}
              <div className="relative space-y-3">

                {workflowSteps.map((step, index) => (
                  <React.Fragment key={step.number}>

                    {/* Workflow Node */}
                    <div
                      className={`p-4 rounded-2xl border flex items-center gap-3 transition-colors ${step.cardClass}`}
                    >

                      {/* Step Number */}
                      <span
                        className={`w-9 h-9 rounded-xl font-mono font-bold flex items-center justify-center text-sm shrink-0 ${step.numberClass}`}
                      >
                        {step.number}
                      </span>

                      {/* Step Description */}
                      <div className="min-w-0">

                        <span className="font-mono font-extrabold text-[var(--text-primary)] block text-sm">
                          {step.title}
                        </span>

                        <span className="block mt-1 text-sm leading-snug text-[var(--text-secondary)]">
                          {step.description}
                        </span>

                      </div>

                    </div>

                    {/* Connecting Arrow */}
                    {index < workflowSteps.length - 1 && (
                      <div
                        className="text-center text-[var(--primary-accent)] font-bold text-base"
                        aria-hidden="true"
                      >
                        ↓
                      </div>
                    )}

                  </React.Fragment>
                ))}

              </div>

              {/* Workflow Footer */}
              <div className="mt-5 pt-4 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">

                <span className="text-sm text-[var(--text-muted)]">
                  Core Philosophy
                </span>

                <span className="text-sm font-bold text-[var(--text-primary)]">
                  Practical Engineering
                </span>

              </div>

            </div>
          </div>

        </div>
      </Container>
    </Section>
  );
}