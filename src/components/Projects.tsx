import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Users,
  Wrench,
} from 'lucide-react';
import { useState } from 'react';
import {
  PORTFOLIO_DATA,
  type PlaceholderLink,
  type ProjectItem,
} from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';
import { Reveal, SectionHeading } from './MotionPrimitives';
import { SmartLink } from './SmartLink';

interface ProjectsProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

function ProjectCard({
  project,
  index,
  onPlaceholderClick,
}: {
  project: ProjectItem;
  index: number;
  onPlaceholderClick: (link: PlaceholderLink) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const previewLimit = 5;
  const hasMoreHighlights = project.highlights.length > previewLimit;
  const visibleHighlights = expanded
    ? project.highlights
    : project.highlights.slice(0, previewLimit);

  return (
    <Reveal delay={index * 0.1}>
      <article className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-3xl">
        {/* Visual Preview Header */}
        <div className="relative overflow-hidden border-b border-slate-800/80 bg-[#070b15]">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading="lazy"
            className="aspect-[16/9.5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div className="absolute top-3.5 left-3.5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-slate-950/85 px-3 py-1 font-mono text-[11px] font-medium text-violet-200 backdrop-blur-md">
              <GraduationCap className="h-3.5 w-3.5 text-violet-400" />
              {project.academicLabel}
            </span>
            {project.role ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-slate-950/85 px-3 py-1 font-mono text-[11px] font-medium text-blue-200 backdrop-blur-md">
                <Wrench className="h-3 w-3 text-blue-400" />
                Role: {project.role}
              </span>
            ) : null}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="mb-3 flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              {project.fullTitle}
            </h3>
            <FolderGit2 className="mt-1 h-5 w-5 shrink-0 text-violet-400/80" />
          </div>

          <p className="text-sm leading-relaxed text-slate-300/95 sm:text-base">
            {project.description}
          </p>

          {/* Team Members if present */}
          {project.teamMembers && project.teamMembers.length > 0 ? (
            <div className="mt-5 rounded-2xl border border-slate-800/80 bg-slate-950/55 p-3.5">
              <div className="mb-2 flex items-center gap-2 font-mono text-xs font-medium text-blue-300">
                <Users className="h-3.5 w-3.5" />
                <span>Team Members</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.teamMembers.map((member) => (
                  <span
                    key={member}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${
                      member === PORTFOLIO_DATA.personal.name
                        ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
                        : 'border-slate-700/70 bg-slate-900/70 text-slate-300'
                    }`}
                  >
                    {member}
                  </span>
                ))}
              </div>
            </div>
          ) : null}

          {/* Key Features / Objectives */}
          <div className="mt-5">
            <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              {project.highlightsTitle}
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {visibleHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs text-slate-300 sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {hasMoreHighlights ? (
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                className="mt-2.5 inline-flex items-center gap-1 font-mono text-xs font-medium text-violet-300 transition hover:text-violet-200"
              >
                {expanded ? (
                  <>
                    <span>Show fewer features</span>
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <span>
                      Show all {project.highlights.length} features
                    </span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            ) : null}
          </div>

          {/* Technologies */}
          <div className="mt-6">
            <h4 className="mb-2.5 font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Technologies Used
            </h4>
            {project.technologies.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200 transition hover:border-violet-400/40"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-slate-700/80 bg-slate-950/50 px-3.5 py-2.5 font-mono text-xs text-slate-400">
                {project.technologiesPlaceholder}
              </div>
            )}
          </div>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800/80 pt-5">
            <SmartLink
              link={project.liveDemo}
              onPlaceholderClick={onPlaceholderClick}
              className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                project.liveDemo.isPlaceholder
                  ? 'border border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-blue-400/50 hover:text-white'
                  : 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-600/20 hover:brightness-110'
              }`}
            >
              <ExternalLink className="h-4 w-4" />
              <span>Live Demo</span>
              {project.liveDemo.isPlaceholder ? (
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  Placeholder
                </span>
              ) : null}
            </SmartLink>

            <SmartLink
              link={project.githubRepo}
              onPlaceholderClick={onPlaceholderClick}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/70 px-4 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-violet-400/50 hover:bg-slate-800/80 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub Repo</span>
              {project.githubRepo.isPlaceholder ? (
                <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-slate-400">
                  Placeholder
                </span>
              ) : null}
            </SmartLink>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects({ onPlaceholderClick }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        eyebrow="Academic Portfolio"
        title={PORTFOLIO_DATA.projects.heading}
        description={PORTFOLIO_DATA.projects.subheading}
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {PORTFOLIO_DATA.projects.items.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onPlaceholderClick={onPlaceholderClick}
          />
        ))}
      </div>
    </section>
  );
}
