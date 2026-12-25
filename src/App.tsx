import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import {
  ArrowDownRight,
  ArrowUp,
  Command,
  Github,
  MapPin,
  Menu,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, type Project } from './data/portfolio';
import { AtelierPreloader } from './components/AtelierPreloader';
import { SilkAuraCanvas } from './components/SilkAuraCanvas';
import { MagneticCursor } from './components/MagneticCursor';
import { MagneticButton } from './components/MagneticButton';
import { KineticMarquee } from './components/KineticMarquee';
import { ProjectShowcase } from './components/ProjectShowcase';
import { CraftStudio } from './components/CraftStudio';
import { JourneyTimeline } from './components/JourneyTimeline';
import { ContactAtelier } from './components/ContactAtelier';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CommandPalette } from './components/CommandPalette';
import { tactileAudio } from './utils/sound';

const NAV_ITEMS = [
  { id: 'work', index: '01', label: 'Projects', href: '#work' },
  { id: 'skills', index: '02', label: 'Skills', href: '#skills' },
  { id: 'journey', index: '03', label: 'Experience', href: '#journey' },
  { id: 'contact', index: '04', label: 'Contact', href: '#contact' },
];

export function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [theme, setTheme] = useState<'nocturne' | 'atelier'>('nocturne');
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 2600);
    return () => clearInterval(interval);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        tactileAudio.playTick(620, 0.04, 0.02);
        setMobileMenuOpen(false);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Scroll-spy for active navbar section + Back-to-top visibility
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.3, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScroll = () => {
      if (window.scrollY < 260) {
        setActiveSection('');
      }
      setShowBackToTop(window.scrollY > 520);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const toggleTheme = () => {
    tactileAudio.playTick(640, 0.05, 0.025);
    setTheme((prev) => (prev === 'nocturne' ? 'atelier' : 'nocturne'));
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    tactileAudio.enabled = next;
    setSoundEnabled(next);
    if (next) {
      tactileAudio.playChime();
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip selection:bg-[var(--accent-primary)] selection:text-[#F2ECE1]">
      <AtelierPreloader onComplete={() => setPreloaderDone(true)} />
      <SilkAuraCanvas theme={theme} />
      <MagneticCursor />
      <div className="film-grain" aria-hidden="true" />

      {/* Top Scroll Progress Hairline */}
      <motion.div
        style={{
          scaleX,
          background:
            'linear-gradient(90deg, var(--accent-primary), var(--accent-tertiary), var(--accent-secondary))',
        }}
        className="fixed top-0 right-0 left-0 z-50 h-[2px] origin-left"
      />

      {/* Floating Glassmorphic Navigation */}
      <header className="fixed top-3 right-0 left-0 z-40 mx-auto max-w-7xl px-4 sm:top-4 md:px-10">
        <nav
          style={{
            backgroundColor: 'var(--bg-glass)',
            borderColor: 'var(--border-subtle)',
          }}
          className="flex items-center justify-between rounded-full border px-3.5 py-2 backdrop-blur-xl sm:px-5 sm:py-2.5 md:px-6"
        >
          <a
            href="#top"
            className="flex items-center gap-2.5 sm:gap-3"
            onClick={() => {
              setMobileMenuOpen(false);
              tactileAudio.playTick(540, 0.04, 0.02);
            }}
          >
            <span
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-serif text-sm italic text-[#F2ECE1]"
              style={{ backgroundColor: 'var(--accent-primary)' }}
            >
              {PROFILE.monogram}
            </span>
            <span className="font-mono text-[11px] tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.18em]">
              {PROFILE.name}
            </span>
          </a>

          {/* Desktop & Tablet Nav Links with Active Scroll-Spy Indicator */}
          <div className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onMouseEnter={() => tactileAudio.playTick(460, 0.03, 0.015)}
                  className="relative py-1 font-mono text-xs tracking-[0.16em] uppercase transition-colors hover:text-[var(--accent-primary)]"
                  style={{
                    color: isActive ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Command Palette Trigger */}
            <button
              type="button"
              onClick={() => {
                tactileAudio.playTick(600, 0.04, 0.02);
                setMobileMenuOpen(false);
                setPaletteOpen(true);
              }}
              aria-label="Open quick command palette"
              data-cursor="SEARCH"
              className="hidden h-9 items-center gap-1.5 rounded-full border px-3 font-mono text-[10px] tracking-wider uppercase text-[var(--text-secondary)] transition-colors hairline-border hover:border-[var(--accent-secondary)] hover:text-[var(--text-primary)] lg:inline-flex"
            >
              <Command className="h-3 w-3" />
              <span>K</span>
            </button>

            {/* Tactile Sound Toggle */}
            <button
              type="button"
              onClick={toggleSound}
              aria-label={soundEnabled ? 'Mute tactile sound' : 'Enable tactile sound'}
              data-cursor={soundEnabled ? 'MUTE' : 'SOUND'}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hairline-border hover:border-[var(--accent-secondary)]"
              style={{
                color: soundEnabled ? 'var(--accent-secondary)' : 'var(--text-muted)',
              }}
            >
              {soundEnabled ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            {/* Nocturne / Atelier Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle color atmosphere"
              data-cursor={theme === 'nocturne' ? 'DAYLIGHT' : 'NOCTURNE'}
              className="flex h-9 items-center gap-2 rounded-full border px-3 font-mono text-[11px] tracking-wider uppercase transition-colors hairline-border hover:border-[var(--accent-primary)] sm:px-3.5"
            >
              {theme === 'nocturne' ? (
                <>
                  <Sun className="h-3.5 w-3.5 text-[var(--accent-tertiary)]" />
                  <span className="hidden sm:inline">Atelier</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
                  <span className="hidden sm:inline">Nocturne</span>
                </>
              )}
            </button>

            {/* Mobile Drawer Toggle */}
            <button
              type="button"
              onClick={() => {
                tactileAudio.playTick(560, 0.04, 0.02);
                setMobileMenuOpen((prev) => !prev);
              }}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border transition-colors hairline-border hover:border-[var(--accent-primary)] md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4 text-[var(--accent-primary)]" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </nav>

        {/* Mobile Glassmorphic Menu Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-strong)',
              }}
              className="mt-2.5 overflow-hidden rounded-3xl border p-4 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="divide-y hairline-border">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => {
                      tactileAudio.playTick(600, 0.04, 0.02);
                      setMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between px-2 py-3.5 transition-colors active:text-[var(--accent-primary)]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[var(--accent-primary)]">
                        {item.index}
                      </span>
                      <span className="font-serif text-2xl tracking-tight">
                        {item.label}
                      </span>
                    </div>
                    <ArrowDownRight className="h-4 w-4 text-[var(--text-muted)]" />
                  </a>
                ))}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 border-t pt-3.5 hairline-border">
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[10px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>@{PROFILE.githubHandle}</span>
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-[10px] tracking-wider uppercase text-[var(--accent-secondary)]"
                >
                  Email Me →
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main id="top" className="relative z-10">
        {/* Hero Section */}
        <section className="mx-auto flex min-h-screen max-w-7xl flex-col justify-between overflow-x-clip px-5 pt-24 pb-10 sm:px-6 sm:pt-32 sm:pb-14 md:px-12 md:pt-36 md:pb-18">
          {/* Top Metadata Strip */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={preloaderDone ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-wrap items-center justify-between gap-3"
          >
            <div
              className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 hairline-border sm:gap-2.5 sm:px-4"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent-secondary)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent-secondary)]" />
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--text-secondary)] sm:text-[11px] sm:tracking-[0.16em]">
                {PROFILE.availability}
              </span>
            </div>

            <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--text-muted)] sm:text-[11px] sm:tracking-[0.16em]">
              <MapPin className="h-3.5 w-3.5 text-[var(--accent-primary)]" />
              <span>{PROFILE.location}</span>
            </div>
          </motion.div>

          {/* Editorial Headline + Transparent Character Composition */}
          <div className="my-auto grid items-center gap-10 py-6 sm:py-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="mb-3 flex items-center gap-2.5 sm:mb-4 sm:gap-3">
                <span className="font-mono text-[11px] tracking-[0.16em] uppercase text-[var(--text-muted)] sm:text-xs">
                  I&apos;m a
                </span>
                <div className="relative h-6 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={PROFILE.roles[roleIndex]}
                      initial={{ y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -18, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block font-mono text-xs font-medium tracking-[0.14em] uppercase text-[var(--accent-secondary)] sm:text-sm sm:tracking-[0.16em]"
                    >
                      {PROFILE.roles[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <div className="overflow-hidden">
                <motion.h1
                  initial={{ y: '100%' }}
                  animate={preloaderDone ? { y: '0%' } : {}}
                  transition={{ duration: 0.85, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="font-serif text-[2.65rem] leading-[0.98] tracking-tight sm:text-6xl lg:text-[4.75rem]"
                >
                  Fast, clean{' '}
                  <span className="relative inline-block italic text-[var(--accent-primary)]">
                    apps
                    <svg
                      viewBox="0 0 180 20"
                      fill="none"
                      className="absolute -bottom-1.5 left-0 w-full"
                    >
                      <motion.path
                        d="M4 15 C 52 4, 128 4, 176 13"
                        stroke="var(--accent-tertiary)"
                        strokeWidth="3"
                        strokeLinecap="round"
                        initial={{ pathLength: 0 }}
                        animate={preloaderDone ? { pathLength: 1 } : {}}
                        transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </svg>
                  </span>
                  <br />
                  that <span className="editorial-gradient-text italic">actually work</span>.
                </motion.h1>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={preloaderDone ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.3 }}
                className="mt-5 max-w-lg text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-6 sm:text-base"
              >
                <strong className="font-medium text-[var(--text-primary)]">{PROFILE.name}</strong>{' '}
                — {PROFILE.bio}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={preloaderDone ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.75, delay: 0.42 }}
                className="mt-7 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4"
              >
                <MagneticButton href="#work" cursorText="EXPLORE">
                  <span
                    className="inline-flex items-center gap-2.5 rounded-full px-6 py-3.5 font-mono text-[11px] font-medium tracking-[0.14em] uppercase text-[#F2ECE1] shadow-lg transition-shadow hover:shadow-[0_0_32px_var(--accent-glow)] sm:gap-3 sm:px-7 sm:py-4 sm:text-xs sm:tracking-[0.16em]"
                    style={{ backgroundColor: 'var(--accent-primary)' }}
                  >
                    <span>Explore Projects</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </span>
                </MagneticButton>

                <MagneticButton href={PROFILE.githubUrl} cursorText="GITHUB">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-5 py-3.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hairline-border hover:border-[var(--accent-secondary)] sm:gap-2.5 sm:px-6 sm:py-4 sm:text-xs sm:tracking-[0.16em]"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <Github className="h-4 w-4" />
                    <span>@{PROFILE.githubHandle}</span>
                  </span>
                </MagneticButton>
              </motion.div>
            </div>

            {/* Right Column — Transparent Character Animation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={preloaderDone ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex flex-col items-center justify-center lg:col-span-5"
            >
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-full opacity-70 blur-3xl"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 42%, var(--accent-glow) 0%, var(--accent-sage-glow) 55%, transparent 78%)',
                  }}
                />

                <svg
                  viewBox="0 0 360 360"
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-y-4 h-[270px] w-[270px] sm:h-[360px] sm:w-[360px]"
                  fill="none"
                >
                  <motion.circle
                    cx="180"
                    cy="180"
                    r="162"
                    stroke="var(--border-strong)"
                    strokeWidth="1"
                    strokeDasharray="5 8"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.circle
                    cx="180"
                    cy="180"
                    r="134"
                    stroke="var(--accent-secondary)"
                    strokeOpacity="0.35"
                    strokeWidth="1"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  />
                </svg>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 flex flex-col items-center"
                >
                  <img
                    src="/character-avatar.webp"
                    alt="Lasya Ravva animated developer character"
                    className="relative z-10 w-64 select-none object-contain sm:w-88 lg:w-[400px]"
                    style={{
                      filter:
                        'drop-shadow(0 0 24px var(--accent-glow)) drop-shadow(0 20px 36px rgba(0, 0, 0, 0.45))',
                    }}
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative z-10 -mt-5 h-3 w-48 rounded-full bg-black/55 blur-md sm:w-72"
                  />

                  <div
                    style={{
                      backgroundColor: 'var(--bg-elevated)',
                      borderColor: 'var(--border-strong)',
                      boxShadow: '0 14px 30px rgba(0, 0, 0, 0.35)',
                    }}
                    className="relative z-20 -mt-2 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border px-4 py-2 font-mono text-[9.5px] tracking-[0.11em] uppercase backdrop-blur-xl sm:gap-x-4 sm:px-5 sm:py-2.5 sm:text-[11px] sm:tracking-[0.14em]"
                  >
                    <span className="text-[var(--text-primary)]">B.Tech CSE</span>
                    <span className="text-[var(--text-muted)]">•</span>
                    <span className="text-[var(--accent-tertiary)]">{PROFILE.cgpa} CGPA</span>
                    <span className="text-[var(--text-muted)]">•</span>
                    <span className="text-[var(--accent-secondary)]">MERN / Postgres</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Hero Scroll Footer */}
          <div className="flex items-center justify-between border-t pt-5 font-mono text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] hairline-border sm:pt-6 sm:text-[11px] sm:tracking-[0.18em]">
            <span className="hidden sm:inline">
              Press Ctrl+K / ⌘K for quick navigation
            </span>
            <span className="sm:hidden">Full-Stack Portfolio • 2026</span>
            <span>Scroll to explore projects ↓</span>
          </div>
        </section>

        {/* Scroll-Velocity Kinetic Marquee */}
        <KineticMarquee />

        {/* Selected Projects */}
        <ProjectShowcase onSelectProject={setSelectedProject} />

        {/* Technical Skills & Interactive Flow */}
        <CraftStudio onSelectProject={setSelectedProject} />

        {/* Internship Experience & Education */}
        <JourneyTimeline />

        {/* Contact & Colophon */}
        <ContactAtelier />
      </main>

      {/* Floating Back to Top Pill */}
      <AnimatePresence>
        {showBackToTop && !selectedProject && !paletteOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.9 }}
            transition={{ duration: 0.25 }}
            onClick={() => {
              tactileAudio.playTick(680, 0.045, 0.025);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Scroll back to top"
            data-cursor="TOP"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
            className="fixed right-4 bottom-4 z-30 flex h-11 w-11 items-center justify-center rounded-full border shadow-xl backdrop-blur-xl transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:right-6 sm:bottom-6"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Quick Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        soundEnabled={soundEnabled}
        onToggleTheme={toggleTheme}
        onToggleSound={toggleSound}
        onSelectProject={setSelectedProject}
      />

      {/* Case Study Deep-Dive Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}

export default App;
