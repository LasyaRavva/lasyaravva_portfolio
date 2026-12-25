import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, SKILL_GROUPS, type Project } from '../data/portfolio';
import { tactileAudio } from '../utils/sound';
import { ArchitectureFlow } from './ArchitectureFlow';

interface CraftStudioProps {
  onSelectProject: (project: Project) => void;
}

const ACCENT_MAP = {
  copper: 'var(--accent-primary)',
  sage: 'var(--accent-secondary)',
  gold: 'var(--accent-tertiary)',
};

const SKILL_PROJECT_MAP: Record<string, string[]> = {
  'React.js': ['arogya-adarsh', 'homely-hub', 'talent-iq'],
  JavaScript: ['arogya-adarsh', 'homely-hub', 'talent-iq'],
  'Node.js': ['homely-hub', 'arogya-adarsh'],
  'Express.js': ['arogya-adarsh', 'homely-hub'],
  'Tailwind CSS': ['arogya-adarsh', 'talent-iq'],
  'PostgreSQL (SQL, query optimisation)': ['arogya-adarsh'],
  MongoDB: ['homely-hub'],
  'REST APIs': ['arogya-adarsh', 'homely-hub'],
  'JWT Authentication': ['homely-hub', 'arogya-adarsh'],
  'Role-Based Access Control': ['homely-hub', 'talent-iq'],
  'Stripe Webhooks': ['arogya-adarsh'],
  Vercel: ['homely-hub', 'talent-iq'],
};

export function CraftStudio({ onSelectProject }: CraftStudioProps) {
  const [selectedSkill, setSelectedSkill] = useState<string | null>(null);
  const [mobileGroupIndex, setMobileGroupIndex] = useState(0);

  const mobileGroup = SKILL_GROUPS[mobileGroupIndex] ?? SKILL_GROUPS[0];

  const linkedProjects = selectedSkill
    ? (SKILL_PROJECT_MAP[selectedSkill] ?? [])
        .map((id) => PROJECTS.find((p) => p.id === id))
        .filter((p): p is Project => Boolean(p))
    : [];

  return (
    <section
      id="skills"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-12 md:py-28"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end md:gap-6">
        <div>
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-primary)]">
            02 — Technical Arsenal &amp; Architecture
          </span>
          <h2 className="mt-2.5 font-serif text-3xl tracking-tight sm:mt-3 sm:text-5xl md:text-6xl">
            Full-Stack <span className="italic text-[var(--accent-tertiary)]">Stack</span> &amp;{' '}
            <span className="italic text-[var(--accent-secondary)]">Engineering</span> Systems
          </h2>
        </div>
        <p className="hidden max-w-md text-sm leading-relaxed text-[var(--text-secondary)] md:block">
          Click any skill pill to see where it is applied across live builds, or trace a full-stack
          request below.
        </p>
      </div>

      {/* Mobile Compact Tabbed Skill Card (< lg) */}
      <div className="lg:hidden">
        <div
          className="grid grid-cols-3 gap-1 rounded-2xl border p-1 hairline-border"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          {SKILL_GROUPS.map((group, idx) => {
            const active = mobileGroupIndex === idx;
            return (
              <button
                key={group.index}
                type="button"
                onClick={() => {
                  tactileAudio.playTick(540, 0.035, 0.02);
                  setMobileGroupIndex(idx);
                }}
                className="rounded-xl px-2 py-2 font-mono text-[10px] tracking-wider uppercase transition-colors"
                style={{
                  backgroundColor: active ? ACCENT_MAP[group.accent] : 'transparent',
                  color: active ? '#F2ECE1' : 'var(--text-secondary)',
                }}
              >
                {group.category}
              </button>
            );
          })}
        </div>

        <div
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-card)',
          }}
          className="mt-3 rounded-2xl border p-5"
        >
          <div className="flex items-center justify-between">
            <span
              className="font-serif text-2xl italic"
              style={{ color: ACCENT_MAP[mobileGroup.accent] }}
            >
              {mobileGroup.index}. {mobileGroup.title}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            {mobileGroup.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 border-t pt-4 hairline-border">
            {mobileGroup.items.map((item) => {
              const isSelected = selectedSkill === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    tactileAudio.playTick(580, 0.03, 0.015);
                    setSelectedSkill(isSelected ? null : item);
                  }}
                  className="rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-all"
                  style={{
                    borderColor: isSelected
                      ? ACCENT_MAP[mobileGroup.accent]
                      : 'var(--border-subtle)',
                    backgroundColor: isSelected ? 'var(--bg-elevated)' : 'transparent',
                    color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop Three Skill & Practice Pillars (lg+) */}
      <div className="hidden gap-6 lg:grid lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <motion.div
            key={group.index}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: idx * 0.1 }}
            whileHover={{ y: -6 }}
            onMouseEnter={() => tactileAudio.playTick(500 + idx * 60, 0.035, 0.02)}
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-card)',
            }}
            className="group relative flex flex-col justify-between rounded-3xl border p-8 transition-colors duration-300 hover:border-[var(--accent-secondary)]"
          >
            <div>
              <div className="flex items-center justify-between">
                <span
                  className="font-serif text-3xl italic"
                  style={{ color: ACCENT_MAP[group.accent] }}
                >
                  {group.index}.
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--text-muted)]">
                  {group.category}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-3xl tracking-tight">{group.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {group.description}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap gap-2 border-t pt-5 hairline-border">
              {group.items.map((item) => {
                const isSelected = selectedSkill === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      tactileAudio.playTick(580, 0.03, 0.015);
                      setSelectedSkill(isSelected ? null : item);
                    }}
                    className="rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase transition-all hover:border-[var(--border-strong)]"
                    style={{
                      borderColor: isSelected
                        ? ACCENT_MAP[group.accent]
                        : 'var(--border-subtle)',
                      backgroundColor: isSelected ? 'var(--bg-elevated)' : 'transparent',
                      color: isSelected ? 'var(--text-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Contextual Skill-to-Project Bar */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-elevated)',
            }}
            className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border px-4 py-3 sm:px-6"
          >
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase">
              <span className="text-[var(--accent-primary)]">{selectedSkill}</span>
              <span className="text-[var(--text-muted)]">•</span>
              <span className="text-[var(--text-secondary)]">
                {linkedProjects.length > 0
                  ? 'Applied in case studies:'
                  : 'Applied across Visys Cloud & Webstack Academy production workflows'}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {linkedProjects.map((proj) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => {
                    tactileAudio.playTick(660, 0.04, 0.02);
                    onSelectProject(proj);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors hairline-border hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)]"
                  style={{ backgroundColor: 'var(--bg-card)' }}
                >
                  <span>{proj.title}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="font-mono text-[10px] tracking-wider uppercase text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              >
                Clear
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Full-Stack Architecture Flow */}
      <ArchitectureFlow />
    </section>
  );
}
