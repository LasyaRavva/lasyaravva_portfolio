import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight, Github, LayoutGrid, Rows3 } from 'lucide-react';
import { PROJECTS, type Project } from '../data/portfolio';
import { ProjectArtwork } from './ProjectArtwork';
import { tactileAudio } from '../utils/sound';

interface ProjectShowcaseProps {
  onSelectProject: (project: Project) => void;
}

const CATEGORIES = ['All', 'Business Websites', 'Web Applications'] as const;

function TiltCard({
  project,
  onSelect,
}: {
  project: Project;
  onSelect: (p: Project) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [cardHovered, setCardHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9 });
  };

  return (
    <motion.article
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setTilt({ rx: 0, ry: 0 });
        setCardHovered(false);
      }}
      onMouseEnter={() => {
        setCardHovered(true);
        tactileAudio.playTick(480, 0.03, 0.015);
      }}
      onClick={() => {
        tactileAudio.playTick(680, 0.05, 0.03);
        onSelect(project);
      }}
      data-cursor="VIEW CASE"
      style={{
        transform: `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        borderColor: 'var(--border-subtle)',
        backgroundColor: 'var(--bg-card)',
      }}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border transition-[transform,border-color] duration-200 ease-out hover:border-[var(--accent-primary)]"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <div className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]">
          <ProjectArtwork
            project={project}
            showPlayControl
            isHovered={cardHovered}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
        <div>
          <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)]">
            <span>{project.tagLabel}</span>
          </div>
          <h3 className="font-serif text-3xl tracking-tight transition-colors duration-300 group-hover:text-[var(--accent-primary)] md:text-4xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {project.subtitle}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-4 hairline-border">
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

          <div className="flex items-center gap-2" onClick={(e) => e.stopPropagation()}>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub`}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
              >
                <Github className="h-4 w-4" />
              </a>
            )}
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} Live Demo`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border hairline-border transition-all duration-300 hover:rotate-45 hover:border-[var(--accent-primary)] hover:bg-[var(--accent-primary)] hover:text-[#F2ECE1]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectShowcase({ onSelectProject }: ProjectShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [hoveredProject, setHoveredProject] = useState<Project | null>(null);

  const portalX = useMotionValue(-300);
  const portalY = useMotionValue(-300);
  const smoothX = useSpring(portalX, { stiffness: 260, damping: 28, mass: 0.6 });
  const smoothY = useSpring(portalY, { stiffness: 260, damping: 28, mass: 0.6 });

  const filtered =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  const handleListPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    portalX.set(e.clientX + 28);
    portalY.set(e.clientY - 115);
  };

  return (
    <section id="work" className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-12 md:py-28">
      {/* Header Row */}
      <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 lg:flex-row lg:items-end">
        <div className="max-w-xl">
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-secondary)]">
            01 — Selected Projects
          </span>
          <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl xl:text-6xl">
            Production Builds &amp;{' '}
            <span className="italic text-[var(--accent-primary)]">Full-Stack</span> Work
          </h2>
        </div>

        <div className="flex w-full shrink-0 flex-wrap items-center justify-between gap-2.5 sm:w-auto sm:flex-nowrap">
          {/* Category Filter Pills */}
          <div
            className="flex flex-wrap items-center gap-1 rounded-2xl border p-1 hairline-border sm:flex-nowrap sm:rounded-full"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    tactileAudio.playTick(540, 0.04, 0.02);
                    setActiveCategory(cat);
                  }}
                  className="relative whitespace-nowrap rounded-full px-2.5 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors sm:px-3.5 sm:text-[11px]"
                  style={{
                    color: active ? '#F2ECE1' : 'var(--text-secondary)',
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* View Mode Toggle */}
          <div
            className="flex shrink-0 items-center gap-1 rounded-full border p-1 hairline-border"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <button
              type="button"
              aria-label="Editorial List View"
              onClick={() => {
                tactileAudio.playTick(600, 0.04, 0.02);
                setViewMode('list');
              }}
              className="rounded-full p-2 transition-colors"
              style={{
                backgroundColor: viewMode === 'list' ? 'var(--bg-card)' : 'transparent',
                color: viewMode === 'list' ? 'var(--accent-primary)' : 'var(--text-muted)',
              }}
            >
              <Rows3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Gallery Grid View"
              onClick={() => {
                tactileAudio.playTick(600, 0.04, 0.02);
                setViewMode('grid');
              }}
              className="rounded-full p-2 transition-colors"
              style={{
                backgroundColor: viewMode === 'grid' ? 'var(--bg-card)' : 'transparent',
                color: viewMode === 'grid' ? 'var(--accent-primary)' : 'var(--text-muted)',
              }}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Editorial List View with Floating Preview Portal */}
      {viewMode === 'list' ? (
        <div
          onPointerMove={handleListPointerMove}
          onPointerLeave={() => setHoveredProject(null)}
          className="relative divide-y border-y hairline-border"
        >
          {filtered.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              onMouseEnter={() => {
                setHoveredProject(project);
                tactileAudio.playTick(440 + idx * 45, 0.035, 0.018);
              }}
              onClick={() => {
                tactileAudio.playTick(680, 0.05, 0.03);
                onSelectProject(project);
              }}
              data-cursor="OPEN CASE"
              className="group relative flex cursor-pointer flex-col justify-between gap-5 py-8 transition-all duration-300 lg:flex-row lg:items-center lg:px-4 lg:py-10 hover:bg-[var(--bg-elevated)]/60"
            >
              <div className="flex items-baseline gap-3.5 sm:gap-5 md:gap-9">
                <span className="font-mono text-xs tracking-widest text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent-primary)]">
                  {project.index}
                </span>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--accent-secondary)] sm:tracking-[0.16em]">
                    {project.tagLabel}
                  </span>
                  <h3 className="mt-1 font-serif text-3xl tracking-tight transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
                    {project.title}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm text-[var(--text-secondary)] md:text-base">
                    {project.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pl-7 sm:pl-9 lg:justify-end lg:pl-0">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div
                  className="flex items-center gap-2"
                  onClick={(e) => e.stopPropagation()}
                >
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border hairline-border text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-secondary)] hover:text-[var(--accent-secondary)]"
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  )}
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border hairline-border transition-all duration-300 group-hover:border-[var(--accent-primary)] hover:rotate-45 hover:bg-[var(--accent-primary)] hover:text-[#F2ECE1]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Floating Cursor-Following Live Video Preview Portal (Desktop) */}
          <AnimatePresence>
            {hoveredProject && (
              <motion.div
                key={hoveredProject.id}
                initial={{ opacity: 0, scale: 0.85, clipPath: 'inset(15% 0% 15% 0%)' }}
                animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                style={{ x: smoothX, y: smoothY }}
                className="pointer-events-none fixed top-0 left-0 z-40 hidden h-56 w-88 overflow-hidden rounded-2xl border border-[#F2ECE1]/20 shadow-2xl lg:block"
              >
                <ProjectArtwork
                  project={hoveredProject}
                  compact
                  autoPlayOnMount
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-[#0D0C0B]/95 to-transparent px-4 py-3">
                  <span className="font-mono text-[10px] tracking-[0.16em] uppercase text-[#F2ECE1]">
                    {hoveredProject.stack.slice(0, 3).join(' • ')}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[#E06A43]">
                    LIVE PREVIEW
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <TiltCard key={project.id} project={project} onSelect={onSelectProject} />
          ))}
        </div>
      )}
    </section>
  );
}
