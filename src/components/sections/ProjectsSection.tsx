"use client";

import React, { useState } from "react";
import type { Project } from "@/types/portfolio.types";
import {
  Container,
  Section,
  SectionHeading,
  buttonVariants,
} from "@/components/ui";
import { portfolioConfig } from "@/config";
import { ProjectCaseStudyModal } from "./ProjectCaseStudyModal";
import { cn } from "@/lib/utils";

const githubLinks: Partial<Record<string, string>> = {
  "crop-nutrient-deficiency-detection":
    "https://github.com/VireshH666/Detection-of-Nutrient-Deficiencies",

  "smart-personal-finance-assistant":
    "https://github.com/VireshH666/Smart-Personal-Finance-Assistant",
};

export function ProjectsSection() {
  const { projects } = portfolioConfig;

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <Section
      id="projects"
      spacing="default"
      className="border-t border-[var(--border)] relative"
    >
      <Container size="default">

        {/* Section Header */}
        <SectionHeading
          eyebrow="02 / PROJECTS"
          title="Featured Projects"
          description="Applied machine learning and deep learning projects in audio signal processing, computer vision and predictive analytics."
        />

        {/* Project Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">

          {projects.map((project) => {
            const isCompleted = project.status === "completed";

            const isAudio =
              project.id === "acoustic-signal-processing";

            const isCrop =
              project.id === "crop-nutrient-deficiency-detection";

            const isFinance =
              project.id === "smart-personal-finance-assistant";

            const githubUrl = githubLinks[project.id];

            return (
              <div
                key={project.id}
                className="p-7 sm:p-8 rounded-3xl bg-[var(--surface-primary)] border border-[var(--border)] card-engineering flex flex-col justify-between relative overflow-hidden group"
              >

                <div>

                  {/* Project Number, Category and Status */}
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

                    <div className="flex items-center gap-2">
                      <span className="text-sm font-mono font-black text-[var(--primary-accent)]">
                        {project.projectNumber}
                      </span>

                      <span className="text-[11px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-wider">
                        {project.category}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full border",
                        isCompleted
                          ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                          : "bg-purple-500/10 text-purple-400 border-purple-500/30"
                      )}
                    >
                      {isCompleted ? "Completed" : "Ongoing Project"}
                    </span>

                  </div>

                  {/* Project Title */}
                  <h3 className="text-xl font-extrabold text-[var(--text-primary)] tracking-tight mb-3">
                    {project.title}
                  </h3>

                  {/* Project Description */}
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6 font-medium">
                    {project.shortDescription}
                  </p>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-[10px] font-mono font-semibold bg-[var(--surface-secondary)] border border-[var(--border)] text-[var(--text-secondary)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Project Workflow */}
                  <div className="w-full rounded-2xl bg-[var(--surface-secondary)] border border-[var(--border)] p-4 mb-6 relative overflow-hidden group-hover:border-[var(--primary-accent)]/40 transition-colors">

                    {/* Background Glow */}
                    <div
                      className={cn(
                        "absolute -bottom-6 -right-6 w-24 h-24 rounded-full blur-xl pointer-events-none opacity-30 group-hover:opacity-60 transition-opacity",
                        isAudio && "bg-purple-500",
                        isCrop && "bg-emerald-500",
                        isFinance && "bg-cyan-500"
                      )}
                    />

                    <div className="text-[10px] font-mono font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2.5">
                      Visual Workflow
                    </div>

                    {/* Workflow Steps */}
                    <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs text-[var(--text-primary)] font-extrabold">

                      {project.workflowSteps.map((step, index) => (
                        <React.Fragment key={index}>

                          <span className="px-2 py-1 rounded-lg bg-[var(--surface-primary)] border border-[var(--border)] shadow-xs">
                            {step}
                          </span>

                          {index < project.workflowSteps.length - 1 && (
                            <span
                              className={cn(
                                "text-xs font-black",
                                isAudio && "text-purple-400",
                                isCrop && "text-emerald-400",
                                isFinance && "text-cyan-400"
                              )}
                            >
                              →
                            </span>
                          )}

                        </React.Fragment>
                      ))}

                    </div>

                    {/* Project Highlights */}
                    <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">

                      {isAudio && (
                        <div>
                          <span className="text-xs text-[var(--text-muted)]">
                            SELD Score Reduction
                          </span>
                          <p className="text-2xl font-black text-purple-400">
                            32.3%
                          </p>
                          <span className="text-xs text-[var(--text-muted)]">
                            F-score improved from 0.63 to 0.78
                          </span>
                        </div>
                      )}

                      {isCrop && (
                        <div>
                          <span className="text-xs text-[var(--text-muted)]">
                            Validation Accuracy
                          </span>
                          <p className="text-2xl font-black text-emerald-400">
                            93%
                          </p>
                          <span className="text-xs text-[var(--text-muted)]">
                            Kaggle dataset of 1,156 rice leaf images
                          </span>
                        </div>
                      )}

                      {isFinance && (
                        <div>
                          <span className="text-xs text-[var(--text-muted)]">
                            Dataset Size
                          </span>
                          <p className="text-2xl font-black text-cyan-400">
                            20,000
                          </p>
                          <span className="text-xs text-[var(--text-muted)]">
                            Records · 1,200 trees · 19 features
                          </span>
                        </div>
                      )}

                    </div>
                  </div>

                </div>

                {/* Action Buttons */}
                <div className="flex flex-col gap-3 pt-2">

                  {/* View Details */}
                  <button
                    type="button"
                    onClick={() => handleOpenModal(project)}
                    className={cn(
                      buttonVariants({
                        variant: "outline",
                        size: "md",
                      }),
                      "w-full text-center font-mono text-xs font-bold border-[var(--border)] hover:bg-[var(--primary-accent)] hover:text-white hover:border-[var(--primary-accent)] transition-all cursor-pointer shadow-sm"
                    )}
                  >
                    View Details ↗
                  </button>

                  {/* GitHub Repository */}
                  {githubUrl && (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({
                          variant: "outline",
                          size: "md",
                        }),
                        "w-full flex items-center justify-center gap-2 text-center font-mono text-xs font-bold border-[var(--border)] hover:bg-[var(--surface-secondary)] transition-all"
                      )}
                    >
                      <svg
                        className="w-4 h-4"
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.481 0-.237-.009-.866-.014-1.7-2.782.604-3.369-1.34-3.369-1.34-.455-1.156-1.11-1.464-1.11-1.464-.908-.621.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.53 2.341 1.088 2.91.832.091-.646.349-1.088.635-1.338-2.221-.253-4.555-1.111-4.555-4.945 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.269.098-2.644 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.846c.85.004 1.705.115 2.504.327 1.909-1.294 2.747-1.025 2.747-1.025.546 1.375.203 2.391.1 2.644.64.699 1.028 1.592 1.028 2.683 0 3.844-2.338 4.689-4.566 4.937.359.311.679.921.679 1.856 0 1.34-.012 2.422-.012 2.752 0 .267.18.578.688.48A10.003 10.003 0 0022 12c0-5.523-4.477-10-10-10z" />
                      </svg>

                      View on GitHub ↗
                    </a>
                  )}

                </div>

              </div>
            );
          })}

        </div>
      </Container>

      {/* Project Details Modal */}
      <ProjectCaseStudyModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

    </Section>
  );
}