"use client";

import React from "react";
import { Container, Section, SectionHeading } from "@/components/ui";

export function EducationSection() {
  return (
    <Section
      id="education"
      spacing="default"
      className="border-t border-[var(--border)] relative overflow-hidden"
    >
      <Container size="default">

        <SectionHeading
          eyebrow="04 / EDUCATION"
          title="Education & Certifications"
          description="Academic qualifications and certifications in data science and deep learning."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

          {/* Education */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] card-engineering">

            <h3 className="text-xl font-extrabold text-[var(--text-primary)] mb-6">
              Academic Background
            </h3>

            {/* Engineering Degree */}
            <div className="p-5 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] mb-4">

              <span className="text-xs font-mono font-bold text-indigo-400">
                2023 – 2027
              </span>

              <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                Bachelor of Engineering
              </h4>

              <p className="mt-1 text-sm font-semibold text-[var(--text-secondary)]">
                Computer Science and Engineering (Data Science)
              </p>

              <p className="mt-2 text-sm text-[var(--text-muted)]">
                BLDEA&apos;s V P Dr PG Halakatti College of Engineering
                and Technology, Vijayapura, Karnataka
              </p>

              <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/30">

                <span className="text-xs text-[var(--text-muted)]">
                  CGPA
                </span>

                <span className="font-bold text-indigo-400">
                  8.45/10
                </span>

              </div>

            </div>

            {/* Pre-University Education */}
            <div className="p-5 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)]">

              <span className="text-xs font-mono font-bold text-cyan-400">
                2023
              </span>

              <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)]">
                Pre-University Course (PCMB)
              </h4>

              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Physics, Chemistry, Mathematics and Biology
              </p>

              <div className="mt-4 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30">

                <span className="text-xs text-[var(--text-muted)]">
                  Percentage
                </span>

                <span className="font-bold text-cyan-400">
                  91%
                </span>

              </div>

            </div>

          </div>

          {/* Certifications */}
          <div className="p-7 sm:p-8 rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] card-engineering">

            <h3 className="text-xl font-extrabold text-[var(--text-primary)] mb-6">
              Certifications
            </h3>

            {/* NPTEL Deep Learning */}
            <div className="p-5 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] mb-4">

              <div className="flex flex-wrap items-center justify-between gap-2">

                <span className="text-xs font-mono font-bold text-purple-400">
                  NPTEL · 2026
                </span>

                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-400/15 text-[var(--text-primary)] border border-slate-400/30">
                  Elite + Silver
                </span>

              </div>

              <h4 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Foundations of Deep Learning
              </h4>

              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Concepts and Applications
              </p>

            </div>

            {/* NPTEL Data Science */}
            <div className="p-5 rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)]">

              <span className="text-xs font-mono font-bold text-emerald-400">
                NPTEL · 2025
              </span>

              <h4 className="mt-3 text-lg font-bold text-[var(--text-primary)]">
                Data Science Using Python
              </h4>

              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                Python programming and data science fundamentals.
              </p>

            </div>

          </div>

        </div>
      </Container>
    </Section>
  );
}