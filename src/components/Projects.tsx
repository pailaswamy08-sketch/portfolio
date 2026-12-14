import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  BarChart3,
  CalendarCheck,
  Car,
  CheckCircle2,
  Code2,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Rocket,
  ShieldCheck,
  Users,
  Wrench,
  X,
} from 'lucide-react';
import { useRef, useState, type CSSProperties, type ComponentType } from 'react';
import {
  SiDocker,
  SiMysql,
  SiOpenjdk,
  SiPostgresql,
  SiReact,
  SiSpringboot,
} from 'react-icons/si';
import {
  PORTFOLIO_DATA,
  type PlaceholderLink,
  type ProjectItem,
} from '../data/portfolio';
import { useDialogAccessibility } from '../hooks/useDialogAccessibility';
import { GitHubIcon } from './BrandIcons';
import { Reveal } from './MotionPrimitives';
import { SmartLink } from './SmartLink';

interface ProjectsProps {
  onPlaceholderClick: (link: PlaceholderLink) => void;
}

type IconComponent = ComponentType<{ className?: string; style?: CSSProperties }>;

interface PillVisual {
  icon: IconComponent;
  rgb: string;
  iconColor: string;
}

function makePillStyle(visual: PillVisual): CSSProperties {
  return {
    '--pill-bg': `rgba(${visual.rgb}, 0.12)`,
    '--pill-bg-hover': `rgba(${visual.rgb}, 0.24)`,
    '--pill-border': `rgba(${visual.rgb}, 0.42)`,
    '--pill-border-hover': `rgba(${visual.rgb}, 0.82)`,
    '--pill-glow': `rgba(${visual.rgb}, 0.34)`,
    '--pill-glow-hover': `rgba(${visual.rgb}, 0.68)`,
  } as CSSProperties;
}

const FEATURE_VISUALS: Record<string, PillVisual> = {
  'Service Bookings': {
    icon: CalendarCheck,
    rgb: '56, 189, 248',
    iconColor: '#38bdf8',
  },
  'Maintenance History': {
    icon: Wrench,
    rgb: '20, 184, 166',
    iconColor: '#2dd4bf',
  },
  'Dynamic Invoices': {
    icon: FileText,
    rgb: '99, 102, 241',
    iconColor: '#93c5fd',
  },
  'Bay Allocation': {
    icon: ShieldCheck,
    rgb: '34, 197, 94',
    iconColor: '#4ade80',
  },
  'Role-Based Access': {
    icon: Users,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
  },
  'Admin Dashboard': {
    icon: BarChart3,
    rgb: '6, 182, 212',
    iconColor: '#22d3ee',
  },
};

const TECH_VISUALS: Record<string, PillVisual> = {
  Java: {
    icon: SiOpenjdk,
    rgb: '249, 115, 22',
    iconColor: '#fb923c',
  },
  'Spring Boot': {
    icon: SiSpringboot,
    rgb: '34, 197, 94',
    iconColor: '#4ade80',
  },
  MySQL: {
    icon: SiMysql,
    rgb: '6, 182, 212',
    iconColor: '#38bdf8',
  },
  React: {
    icon: SiReact,
    rgb: '56, 189, 248',
    iconColor: '#38bdf8',
  },
  Eureka: {
    icon: Layers,
    rgb: '168, 85, 247',
    iconColor: '#c084fc',
  },
  Docker: {
    icon: SiDocker,
    rgb: '59, 130, 246',
    iconColor: '#60a5fa',
  },
  PostgreSQL: {
    icon: SiPostgresql,
    rgb: '99, 102, 241',
    iconColor: '#93c5fd',
  },
};

const DEFAULT_VISUAL: PillVisual = {
  icon: Code2,
  rgb: '139, 92, 246',
  iconColor: '#c4b5fd',
};

function ProjectDetailsModal({
  project,
  onClose,
  onPlaceholderClick,
}: {
  project: ProjectItem | null;
  onClose: () => void;
  onPlaceholderClick: (link: PlaceholderLink) => void;
}) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  useDialogAccessibility(Boolean(project), onClose, dialogRef);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border-violet-500/40 p-6 text-slate-100 focus:outline-none sm:p-8"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-xl text-slate-400 transition hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="mb-4 flex flex-wrap items-center gap-2.5 pr-8">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {project.academicLabel}
              </span>
              {project.role ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/35 bg-violet-500/15 px-3 py-1 font-mono text-xs font-medium text-violet-200">
                  <Wrench className="h-3.5 w-3.5" />
                  My Role: {project.role}
                </span>
              ) : null}
              <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/15 px-3 py-1 font-mono text-xs font-medium text-blue-200">
                <GraduationCap className="h-3.5 w-3.5" />
                Academic Project
              </span>
            </div>

            <h3
              id="project-details-title"
              className="font-display text-xl font-bold text-white sm:text-2xl"
            >
              {project.fullTitle}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.description}
            </p>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#070b15]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="w-full object-cover"
              />
            </div>

            <div className="mt-6">
              <h4 className="mb-3 border-l-2 border-violet-500 pl-3 font-display text-sm font-semibold text-white">
                Complete Feature Highlights
              </h4>
              <div className="grid gap-2 sm:grid-cols-2">
                {project.highlights.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-center gap-2 rounded-xl border border-slate-800/80 bg-slate-950/60 px-3 py-2 text-xs text-slate-200 sm:text-sm"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
              <SmartLink
                link={project.liveDemo}
                onPlaceholderClick={onPlaceholderClick}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:brightness-110"
              >
                <ExternalLink className="h-4 w-4" />
                <span>Live Demo</span>
              </SmartLink>

              <SmartLink
                link={project.githubRepo}
                onPlaceholderClick={onPlaceholderClick}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:border-violet-400/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>GitHub Repo</span>
              </SmartLink>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

export function Projects({ onPlaceholderClick }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const project = PORTFOLIO_DATA.projects.items[0];
  const cardFeatures = project ? project.highlights.slice(0, 6) : [];

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8"
    >
      {/* Section Header */}
      <Reveal className="mx-auto mb-12 flex max-w-2xl flex-col items-center text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1 font-mono text-xs font-medium tracking-wider text-violet-300 uppercase">
          <Rocket className="h-3.5 w-3.5 text-violet-400" />
          <span>My Projects</span>
        </span>
        <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          My <span className="text-violet-400">Projects</span>
        </h2>
        <span
          aria-hidden="true"
          className="mt-2.5 h-1 w-14 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 shadow-sm shadow-violet-500/50"
        />
        <p className="mt-4 text-base leading-relaxed text-slate-400 sm:text-lg">
          {PORTFOLIO_DATA.projects.subheading}
        </p>
      </Reveal>

      {/* Single Featured PrecisionAuto Care Card */}
      {project ? (
        <Reveal>
          <article className="glass-card glass-card-hover relative overflow-hidden rounded-3xl border-violet-500/40 p-6 shadow-[0_0_50px_-18px_rgba(139,92,246,0.38)] sm:p-8 lg:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Content */}
              <div className="lg:col-span-7">
                {/* Card Header */}
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-violet-400/40 bg-gradient-to-br from-violet-600/40 via-indigo-600/30 to-blue-600/30 text-white shadow-[0_0_24px_-6px_rgba(139,92,246,0.6)]">
                      <Car className="h-7 w-7 text-violet-200" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                        {project.fullTitle}
                      </h3>
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-0.5 font-mono text-xs font-medium text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{project.academicLabel}</span>
                        </span>
                        {project.role ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-400/35 bg-blue-500/12 px-3 py-0.5 font-mono text-xs font-medium text-blue-200">
                            <Wrench className="h-3 w-3 text-blue-300" />
                            <span>Role: {project.role}</span>
                          </span>
                        ) : null}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="mt-6">
                  <h4 className="mb-3 border-l-2 border-violet-500 pl-3 font-display text-sm font-semibold tracking-wide text-slate-100">
                    {project.highlightsTitle}
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {cardFeatures.map((feature) => {
                      const visual =
                        FEATURE_VISUALS[feature] ?? DEFAULT_VISUAL;
                      const FeatureIcon = visual.icon;
                      return (
                        <div
                          key={feature}
                          style={makePillStyle(visual)}
                          className="skill-pill inline-flex cursor-default items-center gap-2 rounded-full px-3.5 py-1.5"
                        >
                          <FeatureIcon
                            className="h-3.5 w-3.5 shrink-0"
                            style={{ color: visual.iconColor }}
                          />
                          <span className="text-xs font-medium text-slate-100 sm:text-sm">
                            {feature}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Technologies Used */}
                <div className="mt-6">
                  <h4 className="mb-3 border-l-2 border-violet-500 pl-3 font-display text-sm font-semibold tracking-wide text-slate-100">
                    Technologies Used
                  </h4>
                  <div className="flex flex-wrap gap-2.5">
                    {project.technologies.map((tech) => {
                      const visual = TECH_VISUALS[tech] ?? DEFAULT_VISUAL;
                      const TechIcon = visual.icon;
                      return (
                        <div
                          key={tech}
                          style={makePillStyle(visual)}
                          className="skill-pill inline-flex cursor-default items-center gap-2 rounded-full px-3.5 py-1.5"
                        >
                          <TechIcon
                            className="h-4 w-4 shrink-0"
                            style={{ color: visual.iconColor }}
                          />
                          <span className="text-xs font-semibold text-slate-100 sm:text-sm">
                            {tech}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-6">
                  <SmartLink
                    link={project.liveDemo}
                    onPlaceholderClick={onPlaceholderClick}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:-translate-y-0.5 hover:brightness-110"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live Demo</span>
                  </SmartLink>

                  <SmartLink
                    link={project.githubRepo}
                    onPlaceholderClick={onPlaceholderClick}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-violet-400/50 hover:text-white"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub Repo</span>
                  </SmartLink>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/70 px-5 py-2.5 text-sm font-semibold text-slate-200 transition hover:-translate-y-0.5 hover:border-blue-400/50 hover:text-white"
                  >
                    <span>View Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Right Visual Preview */}
              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-2xl border border-violet-500/25 bg-[#070b15] shadow-2xl">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-4 bg-gradient-to-tr from-violet-600/20 via-transparent to-blue-500/20 blur-2xl"
                  />
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    loading="lazy"
                    className="relative aspect-[16/11] w-full object-cover"
                  />
                  <div className="relative flex items-center justify-between border-t border-slate-800/80 bg-slate-950/85 px-4 py-2.5 font-mono text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5 text-violet-300">
                      <GraduationCap className="h-3.5 w-3.5" />
                      Academic Project
                    </span>
                    <span className="text-slate-400">Spring Boot · Eureka</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom neon line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-violet-500/65 to-transparent"
            />
          </article>
        </Reveal>
      ) : null}

      {/* Bottom tagline matching screenshot */}
      <Reveal delay={0.15} className="mt-10 flex items-center justify-center">
        <p className="text-sm font-medium text-slate-300 sm:text-base">
          Building innovative{' '}
          <span className="font-semibold text-cyan-300">solutions</span> through
          code.
        </p>
      </Reveal>

      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPlaceholderClick={onPlaceholderClick}
      />
    </section>
  );
}
