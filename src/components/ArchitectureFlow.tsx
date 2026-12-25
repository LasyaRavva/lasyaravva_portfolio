import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Database,
  Layers,
  Play,
  Server,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { tactileAudio } from '../utils/sound';

interface FlowNode {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  badge: string;
  accent: 'copper' | 'sage' | 'gold';
  icon: 'client' | 'auth' | 'api' | 'db';
  summary: string;
  code: string;
  tags: string[];
}

interface Scenario {
  id: string;
  label: string;
  projectRef: string;
  endpoint: string;
  nodes: FlowNode[];
}

const ACCENT_MAP = {
  copper: 'var(--accent-primary)',
  sage: 'var(--accent-secondary)',
  gold: 'var(--accent-tertiary)',
};

const SCENARIOS: Scenario[] = [
  {
    id: 'booking-lock',
    label: 'Booking & Race-Guard',
    projectRef: 'Homely Hub',
    endpoint: 'POST /api/v1/bookings',
    nodes: [
      {
        id: 'client',
        step: '01',
        title: 'React Client UI',
        subtitle: 'State, validation & loading guard',
        badge: 'React.js • Hooks',
        accent: 'copper',
        icon: 'client',
        summary:
          'Optimistically disables duplicate submit clicks, validates check-in/check-out dates, and renders clear loading & error feedback.',
        code: `const { mutate, isPending } = useBooking();\nawait mutate({ roomId, checkIn, checkOut });`,
        tags: ['React.js', 'Async State', 'Error Boundaries'],
      },
      {
        id: 'auth',
        step: '02',
        title: 'JWT & RBAC Middleware',
        subtitle: 'Token verification & role guard',
        badge: 'JWT • Protected',
        accent: 'sage',
        icon: 'auth',
        summary:
          'Extracts the Bearer JWT, verifies signature expiry, and attaches authenticated guest/host permissions before touching booking state.',
        code: `const payload = jwt.verify(token, process.env.JWT_SECRET);\nreq.user = { id: payload.sub, role: payload.role };`,
        tags: ['JWT Auth', 'RBAC', 'Express Middleware'],
      },
      {
        id: 'api',
        step: '03',
        title: 'Express Conflict Guard',
        subtitle: 'Overlap detection & atomic check',
        badge: 'Node.js • Express',
        accent: 'gold',
        icon: 'api',
        summary:
          'Runs an atomic date-overlap query inside a single server transaction to prevent concurrent requests from double-booking the same room.',
        code: `const conflict = await Booking.findOne({\n  roomId, checkIn: { $lt: out }, checkOut: { $gt: inDate }\n});`,
        tags: ['REST APIs', 'Race-Condition Safe', 'API Versioning'],
      },
      {
        id: 'db',
        step: '04',
        title: 'MongoDB Persistence',
        subtitle: 'Indexed availability & confirmation',
        badge: 'MongoDB • 201 Created',
        accent: 'sage',
        icon: 'db',
        summary:
          'Commits the confirmed booking document with compound room-date indexing so subsequent availability searches stay fast.',
        code: `{ status: "confirmed", roomId, nights: 3,\n  reference: "HH-9482", committedAt: ISODate() }`,
        tags: ['MongoDB', 'Compound Indexes', 'Zero Double-Book'],
      },
    ],
  },
  {
    id: 'storefront-checkout',
    label: 'E-Commerce & Postgres',
    projectRef: 'Arogya Adarsh',
    endpoint: 'POST /api/v1/checkout',
    nodes: [
      {
        id: 'client',
        step: '01',
        title: 'Vite + React Storefront',
        subtitle: 'Cart, wishlist & category filters',
        badge: 'React • Vite',
        accent: 'copper',
        icon: 'client',
        summary:
          'Synchronizes cart quantities, wishlist items, and search filters cleanly across product pages with fast Vite bundle splitting.',
        code: `dispatch({ type: "SYNC_CART", items });\nconst res = await api.post("/checkout", { cartId });`,
        tags: ['React', 'Vite', 'Tailwind CSS'],
      },
      {
        id: 'auth',
        step: '02',
        title: 'Customer Session & Auth',
        subtitle: 'Verified account & order ownership',
        badge: 'JWT • Account',
        accent: 'sage',
        icon: 'auth',
        summary:
          'Authenticates customer account context and verifies cart ownership before generating a payment intent.',
        code: `if (cart.userId !== req.user.id) {\n  return res.status(403).json({ error: "Forbidden" });\n}`,
        tags: ['JWT', 'Account Scoping', 'REST API'],
      },
      {
        id: 'api',
        step: '03',
        title: 'Express + Stripe Webhook',
        subtitle: 'Signature-verified order fulfillment',
        badge: 'Express • Webhooks',
        accent: 'gold',
        icon: 'api',
        summary:
          'Verifies Stripe webhook signatures on payment completion and reconciles inventory counts reliably before marking orders paid.',
        code: `const event = stripe.webhooks.constructEvent(\n  req.rawBody, sig, process.env.STRIPE_WEBHOOK_SECRET\n);`,
        tags: ['Express.js', 'Stripe Webhooks', 'Idempotency'],
      },
      {
        id: 'db',
        step: '04',
        title: 'PostgreSQL Relational Store',
        subtitle: 'Normalized orders, items & stock',
        badge: 'PostgreSQL • SQL',
        accent: 'sage',
        icon: 'db',
        summary:
          'Executes indexed SQL transactions across orders, line items, and wellness catalog inventory for consistent reporting.',
        code: `BEGIN;\nUPDATE products SET stock = stock - $1 WHERE id = $2;\nINSERT INTO orders (user_id, total) VALUES ($3, $4);\nCOMMIT;`,
        tags: ['PostgreSQL', 'Query Optimisation', 'SQL'],
      },
    ],
  },
  {
    id: 'realtime-collab',
    label: 'Assessment & RBAC',
    projectRef: 'Talent IQ / Internships',
    endpoint: 'GET /api/v1/sessions/:id',
    nodes: [
      {
        id: 'client',
        step: '01',
        title: 'Interactive Workspace UI',
        subtitle: 'Code editor, video & task flow',
        badge: 'React • Lazy Load',
        accent: 'copper',
        icon: 'client',
        summary:
          'Code-split assessment workspace loading multi-language editor panes and live collaboration controls without blocking initial render.',
        code: `const EditorPane = lazy(() => import("./EditorPane"));\n<Suspense fallback={<Skeleton />}><EditorPane /></Suspense>`,
        tags: ['Code Splitting', 'Lazy Loading', 'Accessible UI'],
      },
      {
        id: 'auth',
        step: '02',
        title: 'Role-Based Access Control',
        subtitle: 'Interviewer vs candidate permissions',
        badge: 'RBAC • Guard',
        accent: 'sage',
        icon: 'auth',
        summary:
          'Separates candidate coding actions from interviewer rubric controls using strict route-level RBAC policies.',
        code: `router.patch("/rubric", requireRole("interviewer"),\n  updateEvaluationScore\n);`,
        tags: ['RBAC', 'JWT Auth', 'Route Protection'],
      },
      {
        id: 'api',
        step: '03',
        title: 'Async Data & Error Layer',
        subtitle: 'Resilient REST & document pipelines',
        badge: 'REST • -40% Latency',
        accent: 'gold',
        icon: 'api',
        summary:
          'Handles asynchronous updates, retryable error states, and streamlined workflows—cutting processing overhead up to ~40%.',
        code: `const [state, status] = useAsyncTask(generateDoc);\n// Handles loading, retries & real-time status`,
        tags: ['Async JS', 'REST APIs', 'CI/CD'],
      },
      {
        id: 'db',
        step: '04',
        title: 'Structured Data & Cloud',
        subtitle: 'Vercel, Render & Supabase/SQL',
        badge: 'Deployed • Live',
        accent: 'sage',
        icon: 'db',
        summary:
          'Backed by relational schemas and deployed with automated Git PR workflows across Vercel and Render.',
        code: `GET 200 OK • 38ms\n{ session: "active", participants: 2, synced: true }`,
        tags: ['Vercel / Render', 'Supabase', 'Git PR Workflow'],
      },
    ],
  },
];

function NodeIcon({ kind }: { kind: FlowNode['icon'] }) {
  if (kind === 'client') return <Layers className="h-4 w-4" />;
  if (kind === 'auth') return <ShieldCheck className="h-4 w-4" />;
  if (kind === 'api') return <Server className="h-4 w-4" />;
  return <Database className="h-4 w-4" />;
}

export function ArchitectureFlow() {
  const [scenarioId, setScenarioId] = useState(SCENARIOS[0].id);
  const [activeIndex, setActiveIndex] = useState(0);
  const [simulating, setSimulating] = useState(false);

  const scenario = SCENARIOS.find((s) => s.id === scenarioId) ?? SCENARIOS[0];
  const activeNode = scenario.nodes[activeIndex] ?? scenario.nodes[0];

  useEffect(() => {
    if (!simulating) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => {
        if (prev >= scenario.nodes.length - 1) {
          setSimulating(false);
          tactileAudio.playChime();
          return prev;
        }
        tactileAudio.playTick(520 + (prev + 1) * 70, 0.04, 0.02);
        return prev + 1;
      });
    }, 850);

    return () => clearInterval(timer);
  }, [simulating, scenario.nodes.length]);

  const handleSimulate = () => {
    tactileAudio.playTick(480, 0.04, 0.025);
    setActiveIndex(0);
    setSimulating(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65 }}
      style={{
        borderColor: 'var(--border-strong)',
        backgroundColor: 'var(--bg-elevated)',
      }}
      className="mt-6 overflow-hidden rounded-3xl border p-4 sm:mt-10 sm:p-6 md:p-10"
    >
      {/* Top Bar: Title + Scenario Switcher + Simulate Button */}
      <div className="flex flex-col justify-between gap-4 border-b pb-4 hairline-border sm:gap-5 sm:pb-6 lg:flex-row lg:items-center">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-[10px] tracking-[0.18em] uppercase text-[var(--accent-secondary)] sm:text-[11px] sm:tracking-[0.2em]">
            <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-secondary)]" />
            <span>Interactive Full-Stack Architecture Flow</span>
          </div>
          <p className="mt-1.5 hidden text-sm text-[var(--text-secondary)] sm:block">
            Inspect how React UI, Express/Node APIs, JWT auth, and databases connect across my
            builds.
          </p>
        </div>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
          {/* Scenario Tabs */}
          <div
            className="grid w-full grid-cols-3 gap-1 rounded-2xl border p-1 hairline-border sm:flex sm:w-auto sm:flex-nowrap sm:rounded-full"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            {SCENARIOS.map((sc) => {
              const active = sc.id === scenario.id;
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => {
                    tactileAudio.playTick(560, 0.035, 0.02);
                    setSimulating(false);
                    setScenarioId(sc.id);
                    setActiveIndex(0);
                  }}
                  className="relative truncate rounded-xl px-1.5 py-1.5 text-center font-mono text-[9px] tracking-wide uppercase transition-colors sm:whitespace-nowrap sm:rounded-full sm:px-3 sm:text-[11px] sm:tracking-wider"
                  style={{ color: active ? '#F2ECE1' : 'var(--text-secondary)' }}
                >
                  {active && (
                    <motion.span
                      layoutId="arch-scenario-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl sm:rounded-full"
                      style={{ backgroundColor: 'var(--accent-primary)' }}
                    />
                  )}
                  <span className="relative z-10">{sc.label}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleSimulate}
            data-cursor="TRACE"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2 font-mono text-[10.5px] tracking-wider uppercase transition-colors hover:border-[var(--accent-secondary)] sm:w-auto sm:text-[11px]"
            style={{
              borderColor: simulating ? 'var(--accent-secondary)' : 'var(--border-strong)',
              backgroundColor: 'var(--bg-card)',
              color: simulating ? 'var(--accent-secondary)' : 'var(--text-primary)',
            }}
          >
            <Play className="h-3.5 w-3.5" />
            <span>{simulating ? 'Tracing...' : 'Simulate Request'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive Flow + Inspector */}
      <div className="mt-6 grid gap-5 lg:mt-8 lg:grid-cols-12 lg:items-stretch lg:gap-8">
        {/* Project + Endpoint Subheader */}
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[var(--text-muted)] lg:hidden">
          <span>PROJECT: {scenario.projectRef}</span>
          <span className="text-[var(--accent-tertiary)]">{scenario.endpoint}</span>
        </div>

        {/* Mobile Compact 4-Step Horizontal Stepper (replaces tall vertical stack on < lg) */}
        <div
          className="grid grid-cols-4 gap-1.5 rounded-2xl border p-1.5 hairline-border lg:hidden"
          style={{ backgroundColor: 'var(--bg-primary)' }}
        >
          {scenario.nodes.map((node, idx) => {
            const isSelected = idx === activeIndex;
            const accentColor = ACCENT_MAP[node.accent];
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => {
                  tactileAudio.playTick(540 + idx * 50, 0.035, 0.02);
                  setSimulating(false);
                  setActiveIndex(idx);
                }}
                className="flex flex-col items-center justify-center gap-1 rounded-xl border py-2 px-1 text-center transition-all"
                style={{
                  borderColor: isSelected ? accentColor : 'transparent',
                  backgroundColor: isSelected ? 'var(--bg-card)' : 'transparent',
                  color: isSelected ? accentColor : 'var(--text-secondary)',
                }}
              >
                <NodeIcon kind={node.icon} />
                <span className="font-mono text-[9.5px] leading-none tracking-wider uppercase">
                  {node.step}·{node.icon}
                </span>
              </button>
            );
          })}
        </div>

        {/* Desktop Left: 4-Stage Pipeline */}
        <div className="hidden flex-col justify-between gap-3 lg:col-span-6 lg:flex">
          <div className="mb-1 flex items-center justify-between font-mono text-[11px] text-[var(--text-muted)]">
            <span>PROJECT: {scenario.projectRef}</span>
            <span className="text-[var(--accent-tertiary)]">{scenario.endpoint}</span>
          </div>

          <div className="relative space-y-3">
            {scenario.nodes.map((node, idx) => {
              const isSelected = idx === activeIndex;
              const isPassed = simulating && idx < activeIndex;
              const accentColor = ACCENT_MAP[node.accent];

              return (
                <div key={node.id} className="relative">
                  <button
                    type="button"
                    onClick={() => {
                      tactileAudio.playTick(540 + idx * 50, 0.035, 0.02);
                      setSimulating(false);
                      setActiveIndex(idx);
                    }}
                    className="group relative flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all"
                    style={{
                      borderColor: isSelected
                        ? accentColor
                        : isPassed
                          ? 'var(--accent-secondary)'
                          : 'var(--border-subtle)',
                      backgroundColor: isSelected ? 'var(--bg-card)' : 'var(--bg-primary)',
                    }}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors"
                        style={{
                          borderColor: isSelected ? accentColor : 'var(--border-subtle)',
                          backgroundColor: isSelected ? `${accentColor}22` : 'var(--bg-elevated)',
                          color: isSelected ? accentColor : 'var(--text-secondary)',
                        }}
                      >
                        <NodeIcon kind={node.icon} />
                      </span>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-[var(--text-muted)]">
                            {node.step}
                          </span>
                          <span className="font-serif text-xl tracking-tight md:text-2xl">
                            {node.title}
                          </span>
                        </div>
                        <div className="text-xs text-[var(--text-secondary)]">
                          {node.subtitle}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <span
                        className="hidden rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-wider uppercase sm:inline-block"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          color: isSelected ? accentColor : 'var(--text-muted)',
                        }}
                      >
                        {node.badge}
                      </span>
                      {isSelected && (
                        <motion.span
                          layoutId="flow-active-dot"
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: accentColor }}
                        />
                      )}
                    </div>
                  </button>

                  {/* Connector Pulse between nodes */}
                  {idx < scenario.nodes.length - 1 && (
                    <div className="ml-8 flex h-3 items-center">
                      <div
                        className="h-full w-[2px]"
                        style={{
                          backgroundColor:
                            idx < activeIndex
                              ? 'var(--accent-secondary)'
                              : 'var(--border-subtle)',
                        }}
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Active Layer Inspector */}
        <div className="lg:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${scenario.id}-${activeNode.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-primary)',
              }}
              className="flex h-full flex-col justify-between rounded-2xl border p-4 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="font-mono text-[10px] tracking-[0.16em] uppercase sm:text-[11px] sm:tracking-[0.18em]"
                    style={{ color: ACCENT_MAP[activeNode.accent] }}
                  >
                    Layer {activeNode.step} — {activeNode.badge}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase text-[var(--accent-secondary)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    <span>{simulating ? 'Packet Active' : 'Inspected'}</span>
                  </span>
                </div>

                <h4 className="mt-2.5 font-serif text-2xl tracking-tight sm:mt-3 sm:text-3xl">
                  {activeNode.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:mt-2.5 sm:text-sm">
                  {activeNode.summary}
                </p>

                {/* Real Code / Architecture Snippet */}
                <div
                  className="mt-4 overflow-x-auto rounded-xl border p-3 font-mono text-[11px] leading-relaxed hairline-border sm:mt-5 sm:p-4 sm:text-xs"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <pre className="whitespace-pre-wrap break-words">{activeNode.code}</pre>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 hairline-border sm:mt-6 sm:pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {activeNode.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-2.5 py-0.5 font-mono text-[9.5px] tracking-wider uppercase text-[var(--text-secondary)] hairline-border sm:py-1 sm:text-[10px]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="font-mono text-[9.5px] tracking-widest uppercase text-[var(--text-muted)] sm:text-[10px]">
                  <span className="lg:hidden">Tap step above ↑</span>
                  <span className="hidden lg:inline">Click any node →</span>
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
