import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronDown,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { EDUCATION, EXPERIENCE } from '../data/portfolio';
import { tactileAudio } from '../utils/sound';

const ACCENT_MAP = {
  copper: 'var(--accent-primary)',
  sage: 'var(--accent-secondary)',
  gold: 'var(--accent-tertiary)',
};

export function JourneyTimeline() {
  const [selectedExpId, setSelectedExpId] = useState(EXPERIENCE[0].id);
  const [showFullNotes, setShowFullNotes] = useState(false);
  const [mobileSectionTab, setMobileSectionTab] = useState<'deliverables' | 'notes'>('deliverables');

  const activeExp =
    EXPERIENCE.find((item) => item.id === selectedExpId) ?? EXPERIENCE[0];

  return (
    <section
      id="journey"
      className="relative mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-12 md:py-28"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 md:mb-14 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-tertiary)]">
            03 — Experience &amp; Education
          </span>
          <h2 className="mt-2.5 font-serif text-3xl tracking-tight sm:mt-3 sm:text-5xl md:text-6xl">
            Internships, <span className="italic text-[var(--accent-secondary)]">Impact</span>{' '}
            &amp; Foundations
          </h2>
        </div>
        <p className="hidden max-w-md text-sm leading-relaxed text-[var(--text-secondary)] md:block">
          Select an internship dossier to inspect measurable outcomes, architectural focus, and
          core deliverables.
        </p>
      </div>

      {/* Interactive Split Dossier for Internship Experience */}
      <div className="grid gap-4 lg:grid-cols-12 lg:gap-6">
        {/* Compact Mobile Company Segmented Switcher (< sm) */}
        <div
          className="grid grid-cols-2 gap-1.5 rounded-2xl border p-1.5 hairline-border sm:hidden"
          style={{ backgroundColor: 'var(--bg-elevated)' }}
        >
          {EXPERIENCE.map((item) => {
            const isSelected = item.id === activeExp.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  tactileAudio.playTick(560, 0.04, 0.02);
                  setSelectedExpId(item.id);
                  setShowFullNotes(false);
                  setMobileSectionTab('deliverables');
                }}
                className="rounded-xl border p-2.5 text-left transition-all"
                style={{
                  borderColor: isSelected ? ACCENT_MAP[item.accent] : 'transparent',
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'transparent',
                }}
              >
                <div
                  className="font-mono text-[9.5px] tracking-wider uppercase"
                  style={{ color: ACCENT_MAP[item.accent] }}
                >
                  {item.index} • {item.location}
                </div>
                <div className="mt-0.5 truncate font-serif text-lg leading-tight">
                  {item.company}
                </div>
                <div className="truncate font-mono text-[9.5px] text-[var(--text-muted)]">
                  {item.period}
                </div>
              </button>
            );
          })}
        </div>

        {/* Tablet & Desktop Selector Rail (sm+) — self-start keeps cards compact instead of stretching to match right panel */}
        <div className="hidden content-start gap-3 sm:grid sm:grid-cols-2 lg:col-span-4 lg:flex lg:flex-col lg:self-start lg:gap-4">
          {EXPERIENCE.map((item) => {
            const isSelected = item.id === activeExp.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  tactileAudio.playTick(560, 0.04, 0.02);
                  setSelectedExpId(item.id);
                  setShowFullNotes(false);
                  setMobileSectionTab('deliverables');
                }}
                data-cursor="INSPECT"
                className="group relative overflow-hidden rounded-3xl border p-5 text-left transition-colors lg:p-6"
                style={{
                  borderColor: isSelected ? ACCENT_MAP[item.accent] : 'var(--border-subtle)',
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'var(--bg-elevated)',
                }}
              >
                {isSelected && (
                  <motion.div
                    layoutId="active-exp-indicator"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-y-4 left-0 w-1 rounded-r-full"
                    style={{ backgroundColor: ACCENT_MAP[item.accent] }}
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-1 font-mono text-[11px] tracking-[0.16em] uppercase">
                  <span style={{ color: ACCENT_MAP[item.accent] }}>
                    {item.index} • {item.period}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                    <MapPin className="h-3 w-3" />
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-2.5 font-serif text-2xl tracking-tight md:text-3xl">
                  {item.company}
                </h3>
                <p className="mt-1 font-mono text-xs text-[var(--text-secondary)]">
                  {item.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Interactive Dossier Stage */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            <motion.article
              key={activeExp.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-elevated)',
              }}
              className="rounded-3xl border p-4 sm:p-6 md:p-9"
            >
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-2.5 sm:gap-4">
                <div>
                  <span
                    className="font-mono text-[10px] tracking-[0.16em] uppercase sm:text-[11px] sm:tracking-[0.18em]"
                    style={{ color: ACCENT_MAP[activeExp.accent] }}
                  >
                    {activeExp.type} • {activeExp.period}
                  </span>
                  <h3 className="mt-1.5 font-serif text-2xl tracking-tight sm:mt-2 sm:text-3xl md:text-4xl">
                    {activeExp.role}{' '}
                    <span className="italic text-[var(--text-secondary)]">
                      @ {activeExp.company}
                    </span>
                  </h3>
                </div>

                <span className="hidden rounded-full border px-3.5 py-1 font-mono text-[11px] uppercase text-[var(--text-secondary)] hairline-border sm:inline-block">
                  {activeExp.location}
                </span>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)] sm:mt-4 sm:text-sm md:text-base">
                {activeExp.summary}
              </p>

              {/* 3 Impact Metric Cards */}
              <div className="mt-4 grid grid-cols-3 gap-2 sm:mt-6 sm:gap-3">
                {activeExp.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border p-2.5 hairline-border sm:rounded-2xl sm:p-4"
                    style={{ backgroundColor: 'var(--bg-card)' }}
                  >
                    <div
                      className="font-serif text-lg leading-none sm:text-3xl md:text-4xl"
                      style={{ color: ACCENT_MAP[activeExp.accent] }}
                    >
                      {metric.value}
                    </div>
                    <div className="mt-1 font-mono text-[8.5px] leading-snug tracking-[0.08em] uppercase text-[var(--text-muted)] sm:mt-2 sm:text-[10px] sm:tracking-[0.14em]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Compact Switcher: Key Deliverables vs Full Resume Notes */}
              <div
                className="mt-4 grid grid-cols-2 gap-1 rounded-xl border p-1 hairline-border sm:hidden"
                style={{ backgroundColor: 'var(--bg-primary)' }}
              >
                <button
                  type="button"
                  onClick={() => setMobileSectionTab('deliverables')}
                  className="rounded-lg py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors"
                  style={{
                    backgroundColor:
                      mobileSectionTab === 'deliverables'
                        ? ACCENT_MAP[activeExp.accent]
                        : 'transparent',
                    color:
                      mobileSectionTab === 'deliverables'
                        ? '#F2ECE1'
                        : 'var(--text-secondary)',
                  }}
                >
                  Key Deliverables
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSectionTab('notes')}
                  className="rounded-lg py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors"
                  style={{
                    backgroundColor:
                      mobileSectionTab === 'notes'
                        ? ACCENT_MAP[activeExp.accent]
                        : 'transparent',
                    color:
                      mobileSectionTab === 'notes' ? '#F2ECE1' : 'var(--text-secondary)',
                  }}
                >
                  Full Notes
                </button>
              </div>

              {/* Mobile View (< sm): Ultra-compact deliverables or full notes */}
              <div className="mt-3 sm:hidden">
                {mobileSectionTab === 'deliverables' ? (
                  <div className="grid grid-cols-1 gap-2">
                    {activeExp.pillars.map((pillar) => (
                      <div
                        key={pillar.title}
                        className="rounded-xl border px-3 py-2.5 hairline-border"
                        style={{ backgroundColor: 'var(--bg-primary)' }}
                      >
                        <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--text-primary)]">
                          <Sparkles
                            className="h-3 w-3 shrink-0"
                            style={{ color: ACCENT_MAP[activeExp.accent] }}
                          />
                          <span>{pillar.title}</span>
                        </div>
                        <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                          {pillar.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul
                    className="space-y-2 rounded-xl border p-3 hairline-border"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  >
                    {activeExp.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-[11px] leading-relaxed text-[var(--text-secondary)]"
                      >
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          style={{ backgroundColor: ACCENT_MAP[activeExp.accent] }}
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Tablet & Desktop Deliverable Pillars (sm+) */}
              <div className="mt-6 hidden gap-4 sm:grid sm:grid-cols-2">
                {activeExp.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border p-4 transition-colors hairline-border hover:border-[var(--border-strong)]"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] uppercase text-[var(--text-primary)]">
                      <Sparkles
                        className="h-3 w-3 shrink-0"
                        style={{ color: ACCENT_MAP[activeExp.accent] }}
                      />
                      <span>{pillar.title}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {pillar.summary}
                    </p>
                  </div>
                ))}
              </div>

              {/* Stack + Optional Expandable Full Engineering Notes (sm+) */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4 hairline-border sm:mt-6 sm:pt-5">
                <div className="flex flex-wrap gap-1.5">
                  {activeExp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border sm:py-1 sm:text-[10px]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    tactileAudio.playTick(620, 0.04, 0.02);
                    setShowFullNotes((prev) => !prev);
                  }}
                  className="hidden items-center gap-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-colors hover:text-[var(--accent-primary)] sm:inline-flex"
                  style={{ color: ACCENT_MAP[activeExp.accent] }}
                >
                  <span>{showFullNotes ? 'Hide full notes' : 'Read full notes'}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${
                      showFullNotes ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>

              <AnimatePresence>
                {showFullNotes && (
                  <motion.ul
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="hidden overflow-hidden sm:block"
                  >
                    <div className="mt-5 space-y-2.5 border-t pt-5 hairline-border">
                      {activeExp.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ backgroundColor: ACCENT_MAP[activeExp.accent] }}
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>

      {/* Education & Verified Certification Cards */}
      <div className="mt-14 sm:mt-20">
        <div className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-[var(--text-muted)] sm:mb-8">
          <GraduationCap className="h-4 w-4 text-[var(--accent-secondary)]" />
          <span>Education &amp; Certification</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
              className="flex flex-col justify-between rounded-2xl border p-5 transition-colors hover:border-[var(--accent-primary)] sm:rounded-3xl sm:p-7 md:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs">
                  <span style={{ color: ACCENT_MAP[edu.accent] }}>{edu.period}</span>
                  <span className="text-[var(--text-muted)]">{edu.location}</span>
                </div>
                <h3 className="mt-2.5 font-serif text-xl tracking-tight sm:mt-3 sm:text-2xl md:text-3xl">
                  {edu.institution}
                </h3>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)] sm:mt-2 sm:text-sm">
                  {edu.credential}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 hairline-border sm:mt-6 sm:pt-4">
                <span className="font-mono text-[11px] tracking-wider uppercase text-[var(--accent-tertiary)] sm:text-xs">
                  {edu.detail}
                </span>

                {edu.certificateUrl && (
                  <a
                    href={edu.certificateUrl}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="VIEW CERT"
                    className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-mono text-[10px] tracking-wider uppercase transition-colors hairline-border hover:border-[var(--accent-primary)] hover:text-[var(--accent-primary)] sm:gap-2 sm:px-4 sm:text-[11px]"
                  >
                    <Award className="h-3.5 w-3.5" />
                    <span>Certificate</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
