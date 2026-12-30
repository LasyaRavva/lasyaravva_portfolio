import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowUpRight,
  Github,
  CheckCircle2,
  Target,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { MagneticButton } from './MagneticButton';
import { tactileAudio } from '../utils/sound';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
  onSelectProject: (project: Project) => void;
}

type ModalTab = 'overview' | 'role' | 'scope';

export function CaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [mobileTab, setMobileTab] = useState<ModalTab>('overview');

  const currentIdx = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  useEffect(() => {
    setActiveImageIndex(0);
    setMobileTab('overview');
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && prevProject) {
        tactileAudio.playTick(540, 0.04, 0.02);
        onSelectProject(prevProject);
      }
      if (e.key === 'ArrowRight' && nextProject) {
        tactileAudio.playTick(600, 0.04, 0.02);
        onSelectProject(nextProject);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [nextProject, onClose, onSelectProject, prevProject, project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-[#0D0C0B]/80 p-0 backdrop-blur-md md:items-center md:p-8"
        >
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-t-3xl border shadow-2xl md:rounded-3xl"
          >
            {/* Scrollable Area */}
            <div className="flex-1 overflow-y-auto">
              {/* Top Interactive Hero */}
              <div className="relative h-48 w-full overflow-hidden sm:h-64 md:h-88">
                <ProjectArtwork
                  project={project}
                  showPlayControl
                  activeImageIndex={activeImageIndex}
                />

                {/* Top Controls: Prev / Next + Close */}
                <div className="absolute top-3.5 right-3.5 left-3.5 z-20 flex items-center justify-between sm:top-5 sm:right-5 sm:left-5">
                  <div className="flex items-center gap-1.5">
                    {prevProject && (
                      <button
                        type="button"
                        onClick={() => {
                          tactileAudio.playTick(540, 0.04, 0.02);
                          onSelectProject(prevProject);
                        }}
                        aria-label={`Previous project: ${prevProject.title}`}
                        className="inline-flex h-9 items-center gap-1 rounded-full border border-[#F2ECE1]/25 bg-[#0D0C0B]/75 px-3 font-mono text-[10px] tracking-wider uppercase text-[#F2ECE1] backdrop-blur-md transition-colors hover:border-[#E06A43] sm:h-10"
                      >
                        <ChevronLeft className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">{prevProject.title}</span>
                        <span className="sm:hidden">Prev</span>
                      </button>
                    )}
                    {nextProject && (
                      <button
                        type="button"
                        onClick={() => {
                          tactileAudio.playTick(600, 0.04, 0.02);
                          onSelectProject(nextProject);
                        }}
                        aria-label={`Next project: ${nextProject.title}`}
                        className="inline-flex h-9 items-center gap-1 rounded-full border border-[#F2ECE1]/25 bg-[#0D0C0B]/75 px-3 font-mono text-[10px] tracking-wider uppercase text-[#F2ECE1] backdrop-blur-md transition-colors hover:border-[#7BB09A] sm:h-10"
                      >
                        <span className="hidden sm:inline">{nextProject.title}</span>
                        <span className="sm:hidden">Next</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close case study"
                    data-cursor="CLOSE"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F2ECE1]/25 bg-[#0D0C0B]/75 text-[#F2ECE1] backdrop-blur-md transition-transform hover:scale-105 hover:border-[#E06A43] sm:h-11 sm:w-11"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Supplied Screenshot Gallery Strip */}
              {project.images.length > 0 && (
                <div
                  className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5 hairline-border sm:px-6 md:px-10 md:py-3"
                  style={{ backgroundColor: 'var(--bg-card)' }}
                >
                  <span className="font-mono text-[9.5px] tracking-[0.14em] uppercase text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.18em]">
                    <span className="md:hidden">Tap play above for video • Screens:</span>
                    <span className="hidden md:inline">
                      Hover preview above for live video • Supplied screenshots:
                    </span>
                  </span>
                  <div className="flex items-center gap-2">
                    {project.images.map((img, idx) => {
                      const active = activeImageIndex === idx;
                      return (
                        <button
                          key={img}
                          type="button"
                          onClick={() => setActiveImageIndex(idx)}
                          className="group relative h-9 w-14 overflow-hidden rounded-lg border transition-all sm:h-11 sm:w-18"
                          style={{
                            borderColor: active
                              ? project.palette.primary
                              : 'var(--border-subtle)',
                            opacity: active ? 1 : 0.65,
                          }}
                        >
                          <img
                            src={img}
                            alt={`${project.title} screenshot ${idx + 1}`}
                            className="h-full w-full object-cover object-top"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Body */}
              <div className="p-5 sm:p-6 md:p-10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] tracking-[0.16em] uppercase sm:text-xs sm:tracking-[0.18em]"
                    style={{ color: project.palette.primary }}
                  >
                    {project.index} / 0{PROJECTS.length} — {project.category}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)] sm:text-xs">
                    {project.projectType}
                  </span>
                </div>

                <h3 className="mt-2 font-serif text-3xl tracking-tight sm:mt-3 sm:text-4xl md:text-6xl">
                  {project.title}
                </h3>

                {/* Mobile Segmented Tabs */}
                <div
                  className="mt-4 grid grid-cols-3 gap-1 rounded-2xl border p-1 hairline-border md:hidden"
                  style={{ backgroundColor: 'var(--bg-card)' }}
                >
                  {[
                    { id: 'overview', label: 'Overview' },
                    { id: 'role', label: 'Role & Goal' },
                    { id: 'scope', label: 'Includes' },
                  ].map((tab) => {
                    const active = mobileTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setMobileTab(tab.id as ModalTab)}
                        className="rounded-xl py-2 font-mono text-[10px] tracking-wider uppercase transition-colors"
                        style={{
                          backgroundColor: active ? project.palette.primary : 'transparent',
                          color: active ? '#F2ECE1' : 'var(--text-secondary)',
                        }}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Mobile Tabbed Content (< md) */}
                <div className="mt-4 md:hidden">
                  {mobileTab === 'overview' && (
                    <div className="space-y-4">
                      <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.overview}
                      </p>

                      <div className="grid grid-cols-3 gap-2 border-y py-3.5 hairline-border">
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <div
                              className="font-serif text-lg leading-tight"
                              style={{ color: project.palette.primary }}
                            >
                              {metric.value}
                            </div>
                            <div className="mt-0.5 font-mono text-[9px] tracking-wider uppercase text-[var(--text-muted)]">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {mobileTab === 'role' && (
                    <div className="space-y-4">
                      <div
                        className="rounded-2xl border p-4 hairline-border"
                        style={{ backgroundColor: 'var(--bg-card)' }}
                      >
                        <h4 className="font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                          03 — My Contribution
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.contribution}
                        </p>
                      </div>
                      <div
                        className="rounded-2xl border p-4 hairline-border"
                        style={{ backgroundColor: 'var(--bg-card)' }}
                      >
                        <h4 className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                          <Target className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                          <span>04 — Project Goal</span>
                        </h4>
                        <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {project.goal}
                        </p>
                      </div>
                    </div>
                  )}

                  {mobileTab === 'scope' && (
                    <div
                      className="rounded-2xl border p-4 hairline-border"
                      style={{ backgroundColor: 'var(--bg-card)' }}
                    >
                      <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--accent-secondary)]">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>05 — What the Project Includes</span>
                      </div>
                      <ul className="mt-3 grid gap-2 text-xs text-[var(--text-secondary)]">
                        {project.includes.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                              style={{ backgroundColor: project.palette.primary }}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Desktop Full Editorial Layout (md+) */}
                <div className="hidden md:block">
                  <div className="mt-6">
                    <span className="font-mono text-[11px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
                      02 — Project Overview
                    </span>
                    <p className="mt-2 text-lg leading-relaxed text-[var(--text-secondary)]">
                      {project.overview}
                    </p>
                  </div>

                  <div className="mt-8 grid grid-cols-3 gap-4 border-y py-6 hairline-border">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div
                          className="font-serif text-4xl leading-tight"
                          style={{ color: project.palette.primary }}
                        >
                          {metric.value}
                        </div>
                        <div className="mt-1 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 grid grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
                        03 — My Contribution
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.contribution}
                      </p>
                    </div>
                    <div>
                      <h4 className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
                        <Target className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                        <span>04 — Project Goal</span>
                      </h4>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {project.goal}
                      </p>
                    </div>
                  </div>

                  <div
                    className="mt-8 rounded-2xl border p-6 hairline-border"
                    style={{ backgroundColor: 'var(--bg-card)' }}
                  >
                    <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] uppercase text-[var(--accent-secondary)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>05 — What the Project Includes</span>
                    </div>
                    <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-[var(--text-secondary)]">
                      {project.includes.map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: project.palette.primary }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-6 border-t pt-6 hairline-border">
                    <div>
                      <div className="mb-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
                        06 — Technologies
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border px-3 py-1 font-mono text-[11px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {project.githubUrl && (
                        <MagneticButton href={project.githubUrl} cursorText="CODE">
                          <span
                            className="inline-flex items-center gap-2 rounded-full border px-5 py-3 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-colors hairline-border hover:border-[var(--accent-secondary)]"
                            style={{ backgroundColor: 'var(--bg-card)' }}
                          >
                            <Github className="h-4 w-4" />
                            <span>GitHub</span>
                          </span>
                        </MagneticButton>
                      )}

                      <MagneticButton href={project.liveUrl} cursorText="LIVE">
                        <span
                          className="inline-flex items-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] uppercase text-[#F2ECE1]"
                          style={{ backgroundColor: project.palette.primary }}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </span>
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky Mobile Action Bar */}
            <div
              className="flex items-center gap-2.5 border-t px-4 py-3 hairline-border md:hidden"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border py-2.5 font-mono text-[11px] font-medium tracking-wider uppercase hairline-border"
                  style={{ backgroundColor: 'var(--bg-elevated)' }}
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
              )}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full py-2.5 font-mono text-[11px] font-medium tracking-wider uppercase text-[#F2ECE1]"
                style={{ backgroundColor: project.palette.primary }}
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
