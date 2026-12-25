import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Check,
  Command,
  Copy,
  FolderGit2,
  Github,
  Moon,
  Search,
  Sparkles,
  Sun,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROFILE, PROJECTS, type Project } from '../data/portfolio';
import { tactileAudio } from '../utils/sound';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: 'nocturne' | 'atelier';
  soundEnabled: boolean;
  onToggleTheme: () => void;
  onToggleSound: () => void;
  onSelectProject: (project: Project) => void;
}

interface PaletteAction {
  id: string;
  group: 'Navigate' | 'Case Studies' | 'Actions';
  label: string;
  hint: string;
  keywords: string;
  icon: 'nav' | 'project' | 'copy' | 'theme' | 'sound' | 'github' | 'cert';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  theme,
  soundEnabled,
  onToggleTheme,
  onToggleSound,
  onSelectProject,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setHighlighted(0);
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const actions: PaletteAction[] = useMemo(() => {
    const jumpTo = (hash: string) => {
      onClose();
      setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' });
      }, 80);
    };

    return [
      {
        id: 'nav-work',
        group: 'Navigate',
        label: 'Selected Projects',
        hint: '01 · #work',
        keywords: 'projects portfolio arogya homely talent',
        icon: 'nav',
        run: () => jumpTo('#work'),
      },
      {
        id: 'nav-skills',
        group: 'Navigate',
        label: 'Skills & Architecture Flow',
        hint: '02 · #skills',
        keywords: 'skills stack react node postgres mongodb architecture',
        icon: 'nav',
        run: () => jumpTo('#skills'),
      },
      {
        id: 'nav-exp',
        group: 'Navigate',
        label: 'Experience & Education',
        hint: '03 · #journey',
        keywords: 'experience internship visys webstack masai education btech',
        icon: 'nav',
        run: () => jumpTo('#journey'),
      },
      {
        id: 'nav-contact',
        group: 'Navigate',
        label: 'Contact & Quick Message',
        hint: '04 · #contact',
        keywords: 'contact email hire message gudur',
        icon: 'nav',
        run: () => jumpTo('#contact'),
      },
      ...PROJECTS.map((project) => ({
        id: `project-${project.id}`,
        group: 'Case Studies' as const,
        label: `Inspect ${project.title}`,
        hint: project.stack.slice(0, 3).join(' · '),
        keywords: `${project.title} ${project.category} ${project.stack.join(' ')} ${project.subtitle}`,
        icon: 'project' as const,
        run: () => {
          onClose();
          onSelectProject(project);
        },
      })),
      {
        id: 'action-copy-email',
        group: 'Actions',
        label: copiedEmail ? 'Copied Email!' : `Copy Email (${PROFILE.email})`,
        hint: 'Clipboard',
        keywords: 'email copy contact gmail',
        icon: 'copy',
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
          } catch {
            // Ignore clipboard errors in restricted contexts
          }
          tactileAudio.playChime();
          setCopiedEmail(true);
          setTimeout(() => {
            setCopiedEmail(false);
            onClose();
          }, 900);
        },
      },
      {
        id: 'action-theme',
        group: 'Actions',
        label: `Switch to ${theme === 'nocturne' ? 'Atelier Daylight' : 'Nocturne Dark'} Theme`,
        hint: 'Theme',
        keywords: 'theme dark light nocturne atelier mode color',
        icon: 'theme',
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'action-sound',
        group: 'Actions',
        label: `${soundEnabled ? 'Mute' : 'Enable'} Tactile UI Sound`,
        hint: 'Audio',
        keywords: 'sound audio mute unmute chimes',
        icon: 'sound',
        run: () => {
          onToggleSound();
          onClose();
        },
      },
      {
        id: 'action-github',
        group: 'Actions',
        label: `Open GitHub (@${PROFILE.githubHandle})`,
        hint: 'External',
        keywords: 'github code repositories',
        icon: 'github',
        run: () => {
          window.open(PROFILE.githubUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
      {
        id: 'action-cert',
        group: 'Actions',
        label: 'View Masai School Certificate',
        hint: 'Credential',
        keywords: 'masai certificate empower her education',
        icon: 'cert',
        run: () => {
          const certUrl = PROFILE.socials.find((s) => s.label.includes('Certificate'))?.href;
          if (certUrl) window.open(certUrl, '_blank', 'noreferrer');
          onClose();
        },
      },
    ];
  }, [copiedEmail, onClose, onSelectProject, onToggleSound, onToggleTheme, soundEnabled, theme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.hint.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setHighlighted(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlighted((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlighted((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[highlighted]) {
        e.preventDefault();
        tactileAudio.playTick(680, 0.045, 0.025);
        filtered[highlighted].run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, highlighted, onClose, open]);

  const renderIcon = (kind: PaletteAction['icon']) => {
    if (kind === 'project') return <FolderGit2 className="h-4 w-4 text-[var(--accent-primary)]" />;
    if (kind === 'copy')
      return copiedEmail ? (
        <Check className="h-4 w-4 text-[var(--accent-secondary)]" />
      ) : (
        <Copy className="h-4 w-4 text-[var(--accent-primary)]" />
      );
    if (kind === 'theme')
      return theme === 'nocturne' ? (
        <Sun className="h-4 w-4 text-[var(--accent-tertiary)]" />
      ) : (
        <Moon className="h-4 w-4 text-[var(--accent-primary)]" />
      );
    if (kind === 'sound')
      return soundEnabled ? (
        <VolumeX className="h-4 w-4 text-[var(--text-secondary)]" />
      ) : (
        <Volume2 className="h-4 w-4 text-[var(--accent-secondary)]" />
      );
    if (kind === 'github') return <Github className="h-4 w-4 text-[var(--text-primary)]" />;
    if (kind === 'cert') return <Award className="h-4 w-4 text-[var(--accent-tertiary)]" />;
    return <Sparkles className="h-4 w-4 text-[var(--accent-secondary)]" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#0D0C0B]/75 px-4 pt-[12vh] backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
            className="w-full max-w-xl overflow-hidden rounded-3xl border shadow-2xl"
            role="dialog"
            aria-label="Quick command palette"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b px-5 py-4 hairline-border">
              <Search className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to project, skill, or action..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-muted)]"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close command palette"
                className="rounded-full p-1 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[55vh] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs uppercase text-[var(--text-muted)]">
                  No matching sections or commands
                </div>
              ) : (
                filtered.map((action, idx) => {
                  const active = idx === highlighted;
                  return (
                    <button
                      key={action.id}
                      type="button"
                      onMouseEnter={() => setHighlighted(idx)}
                      onClick={() => {
                        tactileAudio.playTick(660, 0.04, 0.02);
                        action.run();
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors"
                      style={{
                        backgroundColor: active ? 'var(--bg-card)' : 'transparent',
                      }}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border hairline-border"
                          style={{ backgroundColor: 'var(--bg-primary)' }}
                        >
                          {renderIcon(action.icon)}
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-sm font-medium">{action.label}</div>
                          <div className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)]">
                            {action.group}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-[var(--text-muted)]">
                        <span className="hidden sm:inline">{action.hint}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </div>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div
              className="flex items-center justify-between border-t px-5 py-2.5 font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] hairline-border"
              style={{ backgroundColor: 'var(--bg-card)' }}
            >
              <span className="inline-flex items-center gap-1.5">
                <Command className="h-3 w-3" />
                <span>↑↓ Navigate • ↵ Open</span>
              </span>
              <span>ESC Close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
