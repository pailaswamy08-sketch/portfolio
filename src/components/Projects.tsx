import {
  CheckCircle2,
  Code2,
  ExternalLink,
  Layers,
} from 'lucide-react';
import type { CSSProperties, ComponentType } from 'react';
import {
  SiDocker,
  SiMysql,
  SiOpenjdk,
  SiPostgresql,
  SiReact,
  SiSpringboot,
} from 'react-icons/si';
import { PORTFOLIO_DATA, type PlaceholderLink } from '../data/portfolio';
import { SectionHeading } from './MotionPrimitives';
import { SmartLink } from './SmartLink';

interface ProjectsProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

const TECH_VISUALS: Record<string, { icon: IconComponent; color: string }> = {
  Java: { icon: SiOpenjdk, color: '#fb923c' },
  'Spring Boot': { icon: SiSpringboot, color: '#4ade80' },
  MySQL: { icon: SiMysql, color: '#38bdf8' },
  React: { icon: SiReact, color: '#38bdf8' },
  Eureka: { icon: Layers, color: '#94a3b8' },
  Docker: { icon: SiDocker, color: '#60a5fa' },
  PostgreSQL: { icon: SiPostgresql, color: '#93c5fd' },
};

export function Projects({ onPlaceholderClick }: ProjectsProps) {
  const project = PORTFOLIO_DATA.projects.items[0];
  if (!project) return null;

  const hasLiveDemo = !project.liveDemo.isPlaceholder && Boolean(project.liveDemo.url);
  const hasGithub =
    !project.githubRepo.isPlaceholder && Boolean(project.githubRepo.url);

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      <SectionHeading
        title="Featured Project"
        accentWord="Project"
        description={PORTFOLIO_DATA.projects.subheading}
      />

      <article className="surface-card overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Content */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/35 bg-[#12261c] px-3 py-1 text-xs font-semibold text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {project.academicLabel}
              </span>
              {project.role ? (
                <span className="rounded-lg border border-[#232836] bg-[#0a0c10] px-3 py-1 text-xs font-medium text-slate-300">
                  Role: {project.role}
                </span>
              ) : null}
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {project.fullTitle}
            </h3>

            <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="mt-6">
              <h4 className="mb-3 text-sm font-semibold text-white">
                {project.highlightsTitle}
              </h4>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {project.highlights.slice(0, 6).map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-3.5 py-2.5 text-sm font-medium text-slate-200"
                  >
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-emerald-400"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stack */}
            <div className="mt-6">
              <h4 className="mb-3 text-sm font-semibold text-white">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => {
                  const visual = TECH_VISUALS[tech] ?? {
                    icon: Code2,
                    color: '#94a3b8',
                  };
                  const TechIcon = visual.icon;
                  return (
                    <div
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-3.5 py-2"
                    >
                      <TechIcon
                        className="h-4 w-4 shrink-0"
                        style={{ color: visual.color }}
                        aria-hidden="true"
                      />
                      <span className="text-sm font-medium text-slate-200">
                        {tech}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Only Real Working Action Buttons */}
            {hasLiveDemo || hasGithub ? (
              <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-[#232836] pt-6">
                {hasLiveDemo ? (
                  <SmartLink
                    link={project.liveDemo}
                    onPlaceholderClick={onPlaceholderClick}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-base font-semibold text-slate-950 transition hover:bg-emerald-400"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Open Live Demo</span>
                  </SmartLink>
                ) : null}

                {hasGithub ? (
                  <SmartLink
                    link={project.githubRepo}
                    onPlaceholderClick={onPlaceholderClick}
                    className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-[#232836] bg-[#0a0c10] px-5 py-3 text-base font-semibold text-slate-200 transition hover:border-[#363e52] hover:text-white"
                  >
                    <span>GitHub Repo</span>
                  </SmartLink>
                ) : null}
              </div>
            ) : null}
          </div>

          {/* Right Preview */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-[#232836] bg-[#0a0c10]">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
