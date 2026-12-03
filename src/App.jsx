import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Code2,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  Mail,
  Check,
  Copy,
  Terminal,
  Monitor,
  Smartphone,
  Zap,
  ChevronRight,
  X,
  GraduationCap,
  Briefcase,
  Globe,
  Send,
  Sliders,
  Maximize2,
  Activity,
  Server,
  Eye,
  ShieldCheck,
  Wifi,
  WifiOff,
  RefreshCw,
  HardDrive,
  AppWindow
} from 'lucide-react';

// ============================================================================
// BUILT-IN BRAND ICONS (Inline SVGs compatible with lucide-react v1.0+)
// ============================================================================

const Github = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = ({ className = 'w-5 h-5' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// ============================================================================
// DATA & PORTFOLIO CONFIGURATION
// ============================================================================

const CONTACT_EMAIL = 'pawan.tiwari9411@gmail.com';

const PROJECTS = [
  {
    id: 'enterprise-saas-analytics',
    title: 'Enterprise SaaS & Real-Time Analytics Platform',
    category: 'React.js & State Architecture',
    accent: '#06b6d4', // Cyan
    gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent',
    borderAccent: 'border-cyan-500/30 hover:border-cyan-400',
    badgeBg: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/30',
    shortDesc:
      'High-frequency B2B analytics workspace built with React 18, TypeScript, and normalized Redux Toolkit state processing 12,000+ live WebSocket events per second without UI jank.',
    metrics: [
      { label: 'Stream Rate', value: '12k evt/s' },
      { label: 'Bundle Size', value: '-38% Gzip' },
      { label: 'Re-renders', value: '-74%' }
    ],
    techStack: ['React 18', 'TypeScript', 'Redux Toolkit', 'TanStack Query', 'WebSockets', 'Tailwind CSS'],
    architectureHighlights: [
      'Engineered an entity-normalized Redux Toolkit store paired with custom memoized selectors, preventing cascading re-renders across 90+ live dashboard widgets.',
      'Implemented window-virtualized data tables and route-level code splitting, slashing initial JavaScript bundle payload by 38% and achieving sub-1.2s FCP.',
      'Built a shared TypeScript UI component library with strict WCAG accessibility and deterministic error boundaries.'
    ],
    liveDemoUrl: 'https://analytics-workspace.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/react-enterprise-analytics',
    previewType: 'telemetry'
  },
  {
    id: 'nextjs-ssr-commerce',
    title: 'Next.js Full-Stack Commerce & SSR Engine',
    category: 'Next.js & Edge SSR',
    accent: '#10b981', // Emerald
    gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderAccent: 'border-emerald-500/30 hover:border-emerald-400',
    badgeBg: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
    shortDesc:
      'Multi-tenant storefront and merchant portal powered by Next.js App Router, hybrid SSR/ISR edge caching, Server Actions, and sub-50ms global TTFB.',
    metrics: [
      { label: 'Lighthouse Perf', value: '99 / 100' },
      { label: 'Edge TTFB', value: '42 ms' },
      { label: 'Conversion Lift', value: '+24%' }
    ],
    techStack: ['Next.js (App Router)', 'React Server Components', 'TypeScript', 'Node.js', 'Redis Cache', 'Tailwind CSS'],
    architectureHighlights: [
      'Architected hybrid Server-Side Rendering (SSR) and Incremental Static Regeneration (ISR) with on-demand tag revalidation for instant inventory and pricing updates.',
      'Moved heavy catalog filtering and auth token verification into Edge Middleware, reducing origin server load by 62% during flash-sale spikes.',
      'Optimized Core Web Vitals (LCP < 1.1s, CLS 0.00) via streaming Suspense boundaries and responsive image pipelines.'
    ],
    liveDemoUrl: 'https://edge-commerce.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/nextjs-ssr-commerce-core',
    previewType: 'nextjs-ssr'
  },
  {
    id: 'react-native-field-app',
    title: 'React Native Offline-First Field Operations App',
    category: 'Mobile (iOS & Android)',
    accent: '#8b5cf6', // Violet
    gradient: 'from-violet-500/20 via-purple-500/10 to-transparent',
    borderAccent: 'border-violet-500/30 hover:border-violet-400',
    badgeBg: 'bg-violet-500/10 text-violet-300 border-violet-500/30',
    shortDesc:
      'Cross-platform iOS and Android enterprise app with encrypted SQLite local persistence, background delta sync queue, biometric auth, and 60fps gesture interactions.',
    metrics: [
      { label: 'Offline Uptime', value: '100% Sync' },
      { label: 'Code Sharing', value: '92% Shared' },
      { label: 'Crash-Free', value: '99.8%' }
    ],
    techStack: ['React Native', 'TypeScript', 'Redux Persist', 'SQLite / MMKV', 'Reanimated', 'Push Notifications'],
    architectureHighlights: [
      'Designed an optimistic mutation queue backed by local SQLite & MMKV storage so field agents can log inspections, photos, and signatures completely offline.',
      'Built conflict-resolution sync workers that automatically reconcile queued mutations with REST APIs upon network reconnection without data loss.',
      'Shared 92% of domain business logic, validation schemas, and API hooks with the companion React web admin portal.'
    ],
    liveDemoUrl: 'https://mobile-ops.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/react-native-offline-sync',
    previewType: 'react-native'
  },
  {
    id: 'electron-desktop-workspace',
    title: 'Electron.js Multi-Window Desktop Workspace & IPC Bridge',
    category: 'Desktop Engineering',
    accent: '#38bdf8', // Sky
    gradient: 'from-sky-500/20 via-indigo-500/10 to-transparent',
    borderAccent: 'border-sky-500/30 hover:border-sky-400',
    badgeBg: 'bg-sky-500/10 text-sky-300 border-sky-500/30',
    shortDesc:
      'Cross-platform Windows & macOS desktop productivity suite built with Electron.js and React, featuring hardened contextBridge IPC, native file-system watchers, and delta auto-updates.',
    metrics: [
      { label: 'Cold Boot', value: '1.3 sec' },
      { label: 'RAM Footprint', value: '-35% Idle' },
      { label: 'IPC Security', value: 'Sandboxed' }
    ],
    techStack: ['Electron.js', 'React', 'TypeScript', 'Node.js IPC', 'ContextIsolation', 'Auto-Updater'],
    architectureHighlights: [
      'Hardened Main-to-Renderer communication using strict contextIsolation, sandboxed preload scripts, and typed IPC channel validators.',
      'Offloaded heavy local file indexing, SQLite queries, and hardware serial/USB polling to dedicated utility processes so the React UI stays responsive at 60fps.',
      'Implemented multi-monitor window state persistence, native OS system tray controls, and signed differential auto-updates for Windows & macOS.'
    ],
    liveDemoUrl: 'https://desktop-suite.pawantiwari.dev',
    repoUrl: 'https://github.com/pawantiwari-dev/electron-react-ipc-workspace',
    previewType: 'electron'
  }
];

const SKILLS = [
  {
    name: 'React.js (v18 / v19)',
    category: 'Web & SSR',
    level: 'Expert • 6+ Yrs',
    desc: 'Concurrent rendering, custom hooks, render profiling, micro-frontends & accessible UI architecture.',
    accent: 'cyan'
  },
  {
    name: 'Next.js (App Router & SSR)',
    category: 'Web & SSR',
    level: 'Expert • 4+ Yrs',
    desc: 'SSR, ISR, React Server Components, Edge Middleware, SEO & Core Web Vitals optimization.',
    accent: 'cyan'
  },
  {
    name: 'TypeScript',
    category: 'Web & SSR',
    level: 'Expert • 5+ Yrs',
    desc: 'Strict end-to-end type safety, reusable generics, shared cross-platform SDKs & AST linting.',
    accent: 'cyan'
  },
  {
    name: 'Tailwind CSS & Design Systems',
    category: 'Web & SSR',
    level: 'Expert • 5+ Yrs',
    desc: 'Multi-brand component libraries, responsive fluid grids, design tokens & WCAG compliance.',
    accent: 'cyan'
  },
  {
    name: 'React Native (iOS & Android)',
    category: 'Mobile & Desktop',
    level: 'Advanced • 3+ Yrs',
    desc: 'Offline-first SQLite/MMKV storage, native module bridging, deep linking & store release pipelines.',
    accent: 'violet'
  },
  {
    name: 'Electron.js Desktop Apps',
    category: 'Mobile & Desktop',
    level: 'Advanced • 3+ Yrs',
    desc: 'Main/Renderer IPC architecture, contextIsolation security, native OS APIs & auto-updaters.',
    accent: 'violet'
  },
  {
    name: 'Cross-Platform Shared Core',
    category: 'Mobile & Desktop',
    level: 'Specialist • 3+ Yrs',
    desc: 'Monorepo architecture sharing state, hooks & business logic across Web, Mobile, and Desktop.',
    accent: 'violet'
  },
  {
    name: 'Redux Toolkit & TanStack Query',
    category: 'State & Backend',
    level: 'Expert • 6+ Yrs',
    desc: 'Normalized entity caches, optimistic updates, WebSocket streams & deterministic state machines.',
    accent: 'emerald'
  },
  {
    name: 'Node.js, REST & GraphQL',
    category: 'State & Backend',
    level: 'Advanced • 5+ Yrs',
    desc: 'Backend-for-Frontend (BFF) APIs, JWT/OAuth2 auth flows, real-time sockets & CI/CD automation.',
    accent: 'emerald'
  }
];

const TIMELINE = [
  {
    period: '2023 — Present',
    role: 'React Developer',
    organization: 'Uplers',
    type: 'experience',
    summary:
      'Architected, implemented, and maintained core user-facing features for the Uplers Talent Solutions (UTS) portal using React.js and Redux.',
    highlights: ['React 18 / Next.js', 'Redux Toolkit', 'Performance Engineering']
  },
  {
    period: '2020 — 2023',
    role: 'Frontend Software Developer (React)',
    organization: 'Mechlin Technologys Pvt. Ltd.',
    type: 'experience',
    summary:
      'Built modular React component libraries, real-time analytics dashboards, and REST/GraphQL data layers. Leading frontend architecture across React.js, Next.js, React Native, and Electron.js applications. Migrated legacy monolithic web apps to modern TypeScript + Redux Toolkit architectures.',
    highlights: ['React & Redux', 'Design Systems', 'GraphQL / WebSockets / REST API', 'CI/CD','React Native', 'Electron.js IPC']
  },
  {
    period: '2018 — 2020',
    role: 'Master of Computer Applications (MCA)',
    organization: 'Roorkee Institute of Technology (RIT)',
    type: 'education',
    summary:
      'Postgraduate specialization in Software Engineering, Distributed Systems, Data Structures, Algorithms, and Modern Web Technologies.',
    highlights: ['Algorithms & DS', 'Operating Systems', 'Full-Stack Web']
  },
  {
    period: '2015 — 2018',
    role: 'Bachelor of Computer Applications (BCA)',
    organization: 'SSJ Campus, Almora',
    type: 'education',
    summary:
      'Foundational computer science degree covering object-oriented programming, database management systems, networking, and software architecture.',
    highlights: ['DBMS & SQL', 'OOP & Java/C++', 'Computer Networks','Python']
  }
];

// ============================================================================
// 1. INTERACTIVE MULTI-PLATFORM ARCHITECTURE HERO SIMULATOR
// ============================================================================

function CrossPlatformHeroShowcase() {
  const [activePlatform, setActivePlatform] = useState('web');
  const [syncPulse, setSyncPulse] = useState(false);
  const [sharedCounter, setSharedCounter] = useState(142);
  const [offlineMode, setOfflineMode] = useState(false);
  const [ipcChannel, setIpcChannel] = useState('fs:sync-workspace');

  const triggerCrossPlatformSync = () => {
    setSyncPulse(true);
    setSharedCounter((prev) => prev + 1);
    setTimeout(() => setSyncPulse(false), 650);
  };

  const platforms = [
    {
      id: 'web',
      label: 'Web (Next.js SSR)',
      icon: Globe,
      badge: 'Edge SSR • 42ms TTFB',
      accentClass: 'text-cyan-400 border-cyan-500/40 bg-cyan-500/10'
    },
    {
      id: 'mobile',
      label: 'Mobile (React Native)',
      icon: Smartphone,
      badge: 'iOS & Android • Offline Sync',
      accentClass: 'text-violet-400 border-violet-500/40 bg-violet-500/10'
    },
    {
      id: 'desktop',
      label: 'Desktop (Electron.js)',
      icon: Monitor,
      badge: 'Main/Renderer IPC • Native OS',
      accentClass: 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10'
    }
  ];

  return (
    <div className="relative w-full max-w-xl mx-auto lg:ml-auto">
      {/* Ambient Radial Glow Behind Device Frame */}
      <div
        className={`pointer-events-none absolute -inset-4 rounded-3xl blur-2xl opacity-45 transition-colors duration-500 ${
          activePlatform === 'web'
            ? 'bg-gradient-to-tr from-cyan-500/30 via-blue-500/20 to-transparent'
            : activePlatform === 'mobile'
            ? 'bg-gradient-to-tr from-violet-500/30 via-purple-500/20 to-transparent'
            : 'bg-gradient-to-tr from-emerald-500/30 via-teal-500/20 to-transparent'
        }`}
      />

      <div className="relative rounded-2xl bg-[#0b101d]/90 backdrop-blur-xl border border-slate-700/80 shadow-2xl overflow-hidden">
        {/* Top Platform Switcher Tabs */}
        <div className="flex items-center justify-between gap-1.5 p-2.5 bg-[#060911] border-b border-slate-800">
          <div className="flex items-center gap-1.5 w-full">
            {platforms.map((p) => {
              const IconComp = p.icon;
              const isSelected = activePlatform === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => setActivePlatform(p.id)}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-slate-800 text-white border border-slate-600/80 shadow-sm'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
                  }`}
                >
                  <IconComp
                    className={`w-3.5 h-3.5 ${
                      isSelected
                        ? p.id === 'web'
                          ? 'text-cyan-400'
                          : p.id === 'mobile'
                          ? 'text-violet-400'
                          : 'text-emerald-400'
                        : ''
                    }`}
                  />
                  <span className="truncate">{p.label.split(' ')[0]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Simulated Runtime Window Chrome */}
        <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            <span className="ml-1.5 text-slate-400">
              {activePlatform === 'web' && 'https://app.pawantiwari.dev/dashboard'}
              {activePlatform === 'mobile' && 'com.pawantiwari.fieldops (Hermes Engine)'}
              {activePlatform === 'desktop' && 'Electron v33 • Main ↔ Preload ↔ Renderer'}
            </span>
          </div>
          <span
            className={`px-2 py-0.5 rounded-full border text-[10px] ${
              platforms.find((p) => p.id === activePlatform)?.accentClass
            }`}
          >
            {platforms.find((p) => p.id === activePlatform)?.badge}
          </span>
        </div>

        {/* Interactive Runtime Surface Body */}
        <div className="p-5 space-y-4">
          {activePlatform === 'web' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-cyan-400">NEXT.JS APP ROUTER + REACT 18</div>
                  <div className="text-base font-semibold text-white mt-0.5">
                    Hybrid SSR &amp; Redux Toolkit State Engine
                  </div>
                </div>
                <button
                  onClick={triggerCrossPlatformSync}
                  className="px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-300 text-xs font-mono flex items-center gap-1.5 transition"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${syncPulse ? 'animate-spin' : ''}`} />
                  Dispatch Action
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Hydration</div>
                  <div className="text-sm font-mono font-bold text-cyan-300 mt-0.5">24 ms</div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Synced Entities</div>
                  <div className="text-sm font-mono font-bold text-white mt-0.5">
                    #{sharedCounter}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Core Vitals</div>
                  <div className="text-sm font-mono font-bold text-emerald-400 mt-0.5">99 / 100</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800/90 font-mono text-xs text-slate-300 space-y-1">
                <div className="text-slate-500">// Shared TypeScript State Slice (Web + Mobile + Desktop)</div>
                <div>
                  <span className="text-cyan-400">export const</span> useWorkspaceStore ={' '}
                  <span className="text-emerald-400">createNormalizedSlice</span>(&#123;
                </div>
                <div className="pl-4 text-slate-300">
                  activeRecords: <span className="text-amber-300">{sharedCounter}</span>, cacheStrategy:{' '}
                  <span className="text-violet-300">&apos;stale-while-revalidate&apos;</span>
                </div>
                <div>&#125;);</div>
              </div>
            </div>
          )}

          {activePlatform === 'mobile' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-violet-400">
                    REACT NATIVE • SQLITE + MMKV BRIDGE
                  </div>
                  <div className="text-base font-semibold text-white mt-0.5">
                    Offline-First Delta Sync Architecture
                  </div>
                </div>
                <button
                  onClick={() => setOfflineMode(!offlineMode)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center gap-1.5 transition ${
                    offlineMode
                      ? 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                      : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                  }`}
                >
                  {offlineMode ? (
                    <>
                      <WifiOff className="w-3.5 h-3.5" /> Offline Queue
                    </>
                  ) : (
                    <>
                      <Wifi className="w-3.5 h-3.5" /> Online Sync
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Local DB</div>
                  <div className="text-sm font-mono font-bold text-violet-300 mt-0.5">SQLite WAL</div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Sync Queue</div>
                  <div className="text-sm font-mono font-bold text-white mt-0.5">
                    {offlineMode ? '3 Pending' : '0 (Synced)'}
                  </div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Shared Code</div>
                  <div className="text-sm font-mono font-bold text-emerald-400 mt-0.5">92% Core</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800/90 font-mono text-xs text-slate-300 space-y-1">
                <div className="text-slate-500">// Optimistic Mutation + Background Reconciliation</div>
                <div>
                  <span className="text-violet-400">await</span> mmkvQueue.enqueue(&#123; recordId:{' '}
                  <span className="text-amber-300">{sharedCounter}</span>, mode:{' '}
                  <span className="text-cyan-300">
                    &apos;{offlineMode ? 'LOCAL_PERSIST' : 'CLOUD_SYNC'}&apos;
                  </span>{' '}
                  &#125;);
                </div>
              </div>
            </div>
          )}

          {activePlatform === 'desktop' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-xs font-mono text-emerald-400">
                    ELECTRON.JS • SANDBOXED CONTEXT BRIDGE
                  </div>
                  <div className="text-base font-semibold text-white mt-0.5">
                    Typed Main ↔ Renderer IPC Pipeline
                  </div>
                </div>
                <select
                  value={ipcChannel}
                  onChange={(e) => setIpcChannel(e.target.value)}
                  aria-label="Select IPC Channel"
                  className="px-2.5 py-1.5 rounded-lg bg-[#060911] border border-slate-700 text-xs font-mono text-emerald-300 focus:outline-none"
                >
                  <option value="fs:sync-workspace">ipc://fs:sync</option>
                  <option value="os:tray-badge">ipc://os:tray</option>
                  <option value="updater:check">ipc://auto-update</option>
                </select>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Isolation</div>
                  <div className="text-sm font-mono font-bold text-emerald-400 mt-0.5">Enabled</div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">IPC Latency</div>
                  <div className="text-sm font-mono font-bold text-white mt-0.5">0.4 ms</div>
                </div>
                <div className="p-3 rounded-xl bg-[#060911] border border-slate-800">
                  <div className="text-[11px] text-slate-400">Target OS</div>
                  <div className="text-sm font-mono font-bold text-cyan-300 mt-0.5">Win / macOS</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800/90 font-mono text-xs text-slate-300 space-y-1">
                <div className="text-slate-500">// Preload contextBridge (Zero nodeIntegration exposure)</div>
                <div>
                  <span className="text-emerald-400">window.desktopBridge.invoke</span>(
                  <span className="text-amber-300">&apos;{ipcChannel}&apos;</span>, &#123; count:{' '}
                  <span className="text-cyan-300">{sharedCounter}</span> &#125;);
                </div>
              </div>
            </div>
          )}

          {/* Shared Monorepo Architecture Footer Strip */}
          <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% TypeScript Monorepo Core
            </span>
            <span>Web • Mobile • Desktop</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 2. INTERACTIVE ARCHITECTURE PREVIEW FOR PROJECT DETAIL MODAL
// ============================================================================

function ProjectInteractivePreview({ project }) {
  const [simSpeed, setSimSpeed] = useState(1);
  const [selectedIpcChannel, setSelectedIpcChannel] = useState('preload');
  const [syncOffline, setSyncOffline] = useState(false);

  if (project.previewType === 'telemetry') {
    return (
      <div className="rounded-xl bg-[#060911] border border-cyan-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 text-cyan-300 font-mono">
            <Activity className="w-4 h-4 animate-pulse" />
            REDUX TOOLKIT NORMALIZED STREAM • {12000 * simSpeed} EVT/SEC
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 4].map((mult) => (
              <button
                key={mult}
                onClick={() => setSimSpeed(mult)}
                className={`px-2 py-0.5 rounded text-xs font-mono transition ${
                  simSpeed === mult
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {mult}x Load
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-12 gap-1.5 h-24 items-end pt-2">
          {Array.from({ length: 24 }).map((_, idx) => {
            const heightPct = 25 + ((idx * 19 + simSpeed * 23) % 72);
            return (
              <div
                key={idx}
                style={{ height: `${heightPct}%` }}
                className="bg-gradient-to-t from-cyan-600/40 to-cyan-400 rounded-t transition-all duration-300"
              />
            );
          })}
        </div>
        <div className="flex justify-between text-[11px] font-mono text-slate-400">
          <span>Selector Cache: Memoized (O(1) Entity Lookup)</span>
          <span className="text-emerald-400">UI Thread: 60 FPS Locked</span>
        </div>
      </div>
    );
  }

  if (project.previewType === 'react-native') {
    const syncStages = [
      { id: 'sqlite', label: 'SQLite / MMKV Local Write', sub: 'Encrypted • < 2ms Latency' },
      { id: 'queue', label: 'Delta Mutation Queue', sub: syncOffline ? '3 Queued Offline' : 'All Synced' },
      { id: 'reconcile', label: 'REST / Conflict Resolver', sub: 'Optimistic UI Rollback Safe' }
    ];
    return (
      <div className="rounded-xl bg-[#060911] border border-violet-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs text-violet-300 font-mono">
          <span className="flex items-center gap-2">
            <Smartphone className="w-4 h-4" />
            REACT NATIVE OFFLINE-FIRST PIPELINE
          </span>
          <button
            onClick={() => setSyncOffline(!syncOffline)}
            className={`px-2.5 py-0.5 rounded text-[11px] transition ${
              syncOffline
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {syncOffline ? 'Simulate Reconnect' : 'Simulate Airplane Mode'}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {syncStages.map((n, i) => (
            <div
              key={n.id}
              className="text-left p-3 rounded-lg border bg-slate-900/90 border-slate-800"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono text-violet-400">LAYER 0{i + 1}</span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    syncOffline && i === 2 ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />
              </div>
              <div className="text-xs font-semibold text-white">{n.label}</div>
              <div className="text-[11px] text-slate-400 mt-0.5">{n.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (project.previewType === 'electron') {
    const layers = {
      preload: {
        name: 'Preload Script (contextBridge)',
        detail: 'Exposes strictly whitelisted IPC invoke channels with contextIsolation: true.',
        metric: 'Zero Node.js Leakage'
      },
      main: {
        name: 'Electron Main Process (Node.js)',
        detail: 'Manages native OS windows, tray menus, auto-updater, and hardware USB/serial APIs.',
        metric: '1.3s Cold Startup'
      },
      utility: {
        name: 'Dedicated Utility Worker Process',
        detail: 'Runs heavy SQLite indexing and file-system watchers off the React renderer thread.',
        metric: '-35% Idle Memory'
      }
    };
    const current = layers[selectedIpcChannel];

    return (
      <div className="rounded-xl bg-[#060911] border border-sky-500/25 p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="text-sky-300 font-mono flex items-center gap-1.5">
            <AppWindow className="w-4 h-4" />
            ELECTRON MULTI-PROCESS ARCHITECTURE
          </span>
          <span className="font-mono text-emerald-400 font-semibold">{current.metric}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-sky-500/20 to-indigo-600/20 border border-sky-400/30 flex items-center justify-center shrink-0">
            <HardDrive className="w-6 h-6 text-sky-300" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="text-sm font-medium text-white">{current.name}</div>
            <p className="text-xs text-slate-400">{current.detail}</p>
            <div className="flex flex-wrap gap-2 pt-1">
              {Object.keys(layers).map((key) => (
                <button
                  key={key}
                  onClick={() => setSelectedIpcChannel(key)}
                  className={`px-2.5 py-1 rounded-md text-xs capitalize transition ${
                    selectedIpcChannel === key
                      ? 'bg-sky-500 text-slate-950 font-semibold'
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  }`}
                >
                  {key} Process
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Next.js SSR Edge Architecture Preview
  return (
    <div className="rounded-xl bg-[#060911] border border-emerald-500/25 p-4 space-y-3">
      <div className="flex items-center justify-between text-xs font-mono text-emerald-300">
        <span className="flex items-center gap-1.5">
          <Server className="w-4 h-4" />
          NEXT.JS APP ROUTER &amp; EDGE ISR PIPELINE
        </span>
        <span>CACHE HIT: 98.7%</span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">Edge Middleware</div>
          <div className="text-emerald-400 font-mono font-semibold mt-0.5">11 ms</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">RSC Streaming</div>
          <div className="text-cyan-400 font-mono font-semibold mt-0.5">31 ms</div>
        </div>
        <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800">
          <div className="text-slate-400 text-[11px]">Redis Tag ISR</div>
          <div className="text-violet-400 font-mono font-semibold mt-0.5">14 ms</div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 3. INTERACTIVE 3D-TILT SKILL CARD COMPONENT (PURE CSS PERSPECTIVE)
// ============================================================================

function TiltSkillCard({ skill }) {
  const cardRef = useRef(null);
  const [transformStyle, setTransformStyle] = useState(
    'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -7;
    const rotateY = ((x - centerX) / centerX) * 7;

    setTransformStyle(
      `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(
        2
      )}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlowPos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1
    });
  };

  const handleMouseLeave = () => {
    setTransformStyle('perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlowPos((prev) => ({ ...prev, opacity: 0 }));
  };

  const accentColors = {
    cyan: 'text-cyan-400 border-cyan-500/20 group-hover:border-cyan-400/50',
    emerald: 'text-emerald-400 border-emerald-500/20 group-hover:border-emerald-400/50',
    violet: 'text-violet-400 border-violet-500/20 group-hover:border-violet-400/50'
  };

  const glowRgba =
    skill.accent === 'emerald'
      ? 'rgba(16, 185, 129, 0.16)'
      : skill.accent === 'violet'
      ? 'rgba(139, 92, 246, 0.16)'
      : 'rgba(6, 182, 212, 0.16)';

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform: transformStyle }}
      className={`group relative rounded-2xl bg-slate-900/60 backdrop-blur-md border p-5 transition-transform duration-200 ease-out overflow-hidden ${
        accentColors[skill.accent]
      }`}
    >
      {/* Dynamic Cursor Spotlight */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: glowPos.opacity,
          background: `radial-gradient(circle at ${glowPos.x}% ${glowPos.y}%, ${glowRgba}, transparent 65%)`
        }}
      />

      <div className="relative z-10 flex items-start justify-between gap-2 mb-2.5">
        <h3 className="text-base font-semibold text-white group-hover:text-cyan-200 transition-colors">
          {skill.name}
        </h3>
        <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-slate-950/80 border border-slate-800 text-slate-300 whitespace-nowrap">
          {skill.level}
        </span>
      </div>
      <p className="relative z-10 text-sm text-slate-400 leading-relaxed">{skill.desc}</p>
      <div className="relative z-10 mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-500">
        <span>{skill.category}</span>
        <span className={accentColors[skill.accent].split(' ')[0]}>● Production Verified</span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [skillFilter, setSkillFilter] = useState('All');
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: 'Senior React / Cross-Platform Engineer Role',
    message: ''
  });
  const [formStatus, setFormStatus] = useState({ type: 'idle', message: '' });
  const [activeSection, setActiveSection] = useState('hero');

  // Filter skills cleanly
  const filteredSkills = useMemo(() => {
    if (skillFilter === 'All') return SKILLS;
    return SKILLS.filter((s) => s.category === skillFilter);
  }, [skillFilter]);

  // Track scroll position for active navigation indicator
  useEffect(() => {
    const sections = ['hero', 'projects', 'stack', 'experience', 'contact'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 240;
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && scrollPos >= el.offsetTop && scrollPos < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close project modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && selectedProject) {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCopy = (text, fieldName) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormStatus({
        type: 'error',
        message: 'Please complete your name, email address, and project or role details.'
      });
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formState.email)) {
      setFormStatus({
        type: 'error',
        message: 'Please enter a valid email address.'
      });
      return;
    }

    const emailBody = [
      `Name: ${formState.name}`,
      `Email: ${formState.email}`,
      `Engagement: ${formState.subject}`,
      '',
      formState.message
    ].join('\n');
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      formState.subject
    )}&body=${encodeURIComponent(emailBody)}`;
    setFormStatus({
      type: 'success',
      message: `Your email draft is ready to send to ${CONTACT_EMAIL}.`
    });
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200 font-sans overflow-x-hidden">
      {/* ==================================================================== */}
      {/* FLOATING GLASSMORPHIC NAVIGATION BAR                                 */}
      {/* ==================================================================== */}
      <header className="fixed top-0 inset-x-0 z-40 border-b border-white/[0.06] bg-[#090d16]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-600 to-violet-600 p-[1px]">
              <div className="w-full h-full rounded-[11px] bg-[#090d16] flex items-center justify-center font-mono font-bold text-sm text-cyan-300 group-hover:bg-transparent group-hover:text-white transition-all">
                PT
              </div>
            </div>
            <div>
              <span className="font-semibold tracking-tight text-white block leading-none">
                Pawan Tiwari
              </span>
              <span className="text-[11px] font-mono text-cyan-400/90">
                Senior Cross-Platform Engineer
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1 bg-slate-900/70 border border-slate-800/80 rounded-full p-1">
            {[
              { id: 'hero', label: 'Overview' },
              { id: 'projects', label: 'Projects' },
              { id: 'stack', label: 'Tech Stack' },
              { id: 'experience', label: 'Journey' },
              { id: 'contact', label: 'Contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeSection === item.id
                    ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-semibold text-xs sm:text-sm transition-all shadow-lg shadow-cyan-500/20"
            >
              Hire / Collaborate
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* 1. MULTI-PLATFORM ARCHITECTURE HERO SECTION                          */}
      {/* ==================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
      >
        {/* Subtle Architectural Grid Backdrop */}
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)',
            backgroundSize: '48px 48px'
          }}
        />
        <div className="pointer-events-none absolute top-1/4 -left-32 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-1/4 right-0 w-96 h-96 rounded-full bg-violet-500/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Core Positioning & CTAs */}
            <div className="lg:col-span-6 space-y-6">
              {/* Availability & Experience Pill */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-slate-900/80 border border-cyan-500/30 backdrop-blur-md">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
                </span>
                <span className="text-xs font-mono text-slate-200">
                  6+ Years Experience • Web • Mobile • Desktop
                </span>
              </div>

              {/* Hero Headline */}
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
                  Pawan Tiwari
                  <span className="block mt-2 bg-gradient-to-r from-cyan-400 via-emerald-300 to-violet-400 bg-clip-text text-transparent">
                    Senior Frontend &amp; Cross-Platform Engineer
                  </span>
                </h1>
              </div>

              {/* Authentic Multi-Surface Tagline */}
              <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
                Architecting high-performance production applications across{' '}
                <span className="text-white font-medium">React.js</span>,{' '}
                <span className="text-white font-medium">Next.js</span>,{' '}
                <span className="text-white font-medium">React Native</span>, and{' '}
                <span className="text-white font-medium">Electron.js</span>—with unified TypeScript
                state systems, offline-first mobile sync, and hardened desktop IPC bridges.
              </p>

              {/* Quick CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <button
                  onClick={() => scrollToSection('projects')}
                  className="px-6 py-3.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/25"
                >
                  Explore Architectures
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => scrollToSection('stack')}
                  className="px-5 py-3.5 rounded-xl bg-slate-900/85 hover:bg-slate-800 text-white border border-slate-700/80 hover:border-violet-400/50 font-medium text-sm flex items-center gap-2 backdrop-blur-md transition-all"
                >
                  <Cpu className="w-4 h-4 text-violet-400" />
                  Tech Stack
                </button>

                <button
                  onClick={() => scrollToSection('contact')}
                  className="px-5 py-3.5 rounded-xl bg-slate-900/60 hover:bg-slate-800/80 text-slate-200 border border-slate-800 hover:border-emerald-400/50 font-medium text-sm flex items-center gap-2 backdrop-blur-md transition-all"
                >
                  <Mail className="w-4 h-4 text-emerald-400" />
                  Get in Touch
                </button>
              </div>

              {/* Key Engineering Metrics Strip */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-800/80 max-w-lg">
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-white font-mono">6+</div>
                  <div className="text-xs text-slate-400 mt-0.5">Years Production React</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-cyan-400 font-mono">3 OS</div>
                  <div className="text-xs text-slate-400 mt-0.5">Web, Mobile &amp; Desktop</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-bold text-emerald-400 font-mono">-38%</div>
                  <div className="text-xs text-slate-400 mt-0.5">Avg Bundle Reduction</div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Multi-Platform Runtime Simulator */}
            <div className="lg:col-span-6">
              <CrossPlatformHeroShowcase />
            </div>
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 2. CROSS-PLATFORM PROJECT SHOWCASE                                   */}
      {/* ==================================================================== */}
      <section id="projects" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
              <Layers className="w-4 h-4" />
              Production Client Architectures
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Web, Mobile &amp; Desktop Engineering Showcase
            </h2>
          </div>
          <p className="text-sm text-slate-400 max-w-md">
            Select any project card to inspect system benchmarks, interactive IPC/sync simulators,
            and production architectural decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {PROJECTS.map((project, index) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedProject(project);
                }
              }}
              className={`group relative rounded-2xl bg-slate-900/65 backdrop-blur-xl border ${project.borderAccent} p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer flex flex-col justify-between overflow-hidden`}
            >
              {/* Ambient Card Gradient */}
              <div
                className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-60 group-hover:opacity-100 transition-opacity`}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span
                    className={`text-xs font-mono px-3 py-1 rounded-full border ${project.badgeBg}`}
                  >
                    0{index + 1} • {project.category}
                  </span>
                  <span className="w-9 h-9 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-center text-slate-400 group-hover:text-white group-hover:border-slate-600 transition">
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-cyan-200 transition-colors">
                  {project.title}
                </h3>

                <p className="text-sm text-slate-300/90 leading-relaxed mb-6">
                  {project.shortDesc}
                </p>
              </div>

              <div className="relative z-10 space-y-5">
                {/* Performance Metrics Row */}
                <div className="grid grid-cols-3 gap-2.5 p-3 rounded-xl bg-[#060911]/85 border border-slate-800/90">
                  {project.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-[11px] text-slate-400">{m.label}</div>
                      <div className="text-sm font-mono font-semibold text-white mt-0.5">
                        {m.value}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs px-2.5 py-1 rounded-md bg-slate-950/90 border border-slate-800 text-slate-300 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                  <span className="flex items-center gap-1.5">
                    <Eye className="w-4 h-4" />
                    Inspect Architecture &amp; Live Simulator
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 3. INTERACTIVE TECH STACK MATRIX (WITH 3D TILT CARDS)                */}
      {/* ==================================================================== */}
      <section
        id="stack"
        className="relative py-24 px-4 sm:px-6 lg:px-8 border-y border-white/[0.06] bg-slate-950/40"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-violet-400 mb-2">
                <Code2 className="w-4 h-4" />
                Core Engineering Capabilities
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Cross-Platform Tech Stack Matrix
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 bg-slate-900/90 p-1.5 rounded-xl border border-slate-800">
              {['All', 'Web & SSR', 'Mobile & Desktop', 'State & Backend'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSkillFilter(cat)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                    skillFilter === cat
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-slate-950 shadow-md'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredSkills.map((skill) => (
              <TiltSkillCard key={skill.name} skill={skill} />
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 4. CAREER & EDUCATION TIMELINE                                       */}
      {/* ==================================================================== */}
      <section id="experience" className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
            <Terminal className="w-4 h-4" />
            Career &amp; Academic Foundation
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            6+ Years of Engineering Progression
          </h2>
        </div>

        <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-cyan-500 before:via-violet-500 before:to-emerald-500/30">
          {TIMELINE.map((item, idx) => {
            const isExp = item.type === 'experience';
            return (
              <div
                key={idx}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group"
              >
                {/* Timeline Center Icon */}
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 bg-[#090d16] z-10 shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg ${
                    isExp
                      ? 'border-cyan-400 text-cyan-400 shadow-cyan-500/20'
                      : 'border-violet-400 text-violet-400 shadow-violet-500/20'
                  }`}
                >
                  {isExp ? (
                    <Briefcase className="w-4 h-4" />
                  ) : (
                    <GraduationCap className="w-4 h-4" />
                  )}
                </div>

                {/* Timeline Card */}
                <div className="w-[calc(100%-3.5rem)] md:w-[calc(50%-2.5rem)] rounded-2xl bg-slate-900/70 backdrop-blur-md border border-slate-800 hover:border-slate-700 p-6 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span
                      className={`text-xs font-mono px-2.5 py-0.5 rounded-full ${
                        isExp
                          ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30'
                          : 'bg-violet-500/10 text-violet-300 border border-violet-500/30'
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-xs font-mono text-slate-500 uppercase">
                      {isExp ? 'Experience' : 'Education'}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <div className="text-sm font-medium text-emerald-400 mb-3">
                    {item.organization}
                  </div>
                  <p className="text-sm text-slate-300/90 leading-relaxed mb-4">{item.summary}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {item.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ==================================================================== */}
      {/* 5. CONTACT & SOCIAL GLASSMORPHIC SECTION                             */}
      {/* ==================================================================== */}
      <section
        id="contact"
        className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-white/[0.06] bg-gradient-to-b from-[#090d16] to-[#05070d]"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Direct Contact & Social Hub */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-400 mb-2">
                  <Sparkles className="w-4 h-4" />
                  Initiate Collaboration
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                  Let&apos;s Build Across Web, Mobile &amp; Desktop
                </h2>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  Open to Senior Frontend Engineer (React / Next.js), Senior React Native Developer,
                  and Electron.js Desktop Architecture roles.
                </p>
              </div>

              {/* Quick Copy Cards */}
              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs text-slate-400">Direct Email</div>
                      <div className="text-sm font-mono text-white truncate">
                        {CONTACT_EMAIL}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy(CONTACT_EMAIL, 'email')}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 flex items-center gap-1.5 shrink-0 transition"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400 shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <div className="truncate">
                      <div className="text-xs text-slate-400">Location &amp; Availability</div>
                      <div className="text-sm font-mono text-white truncate">
                        India (IST / UTC+5:30) • Remote / Hybrid
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Buttons */}
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://github.com/Mr-Strange-Pwn/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-sm text-slate-200 flex items-center gap-2 transition"
                >
                  <Github className="w-4 h-4 text-cyan-400" />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/pawan-tiwari-1253a6a8/"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-600 text-sm text-slate-200 flex items-center gap-2 transition"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  LinkedIn
                </a>
              </div>
            </div>

            {/* Right Interactive Contact Form */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-2xl bg-slate-900/65 backdrop-blur-xl border border-slate-800 p-6 sm:p-8 space-y-5 shadow-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2">
                      YOUR NAME *
                    </label>
                    <input
                      type="text"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="Alex Rivera"
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-2">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      type="email"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="alex@company.com"
                      className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">
                    ENGAGEMENT SCOPE
                  </label>
                  <select
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white transition"
                  >
                    <option>Senior React / Cross-Platform Engineer Role</option>
                    <option>Next.js Full-Stack SaaS &amp; SSR Architecture</option>
                    <option>React Native Mobile App Engineering</option>
                    <option>Electron.js Desktop Application Development</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-slate-400 mb-2">
                    PROJECT OR ROLE DETAILS *
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="Tell me about your product surface (Web, Mobile, Desktop), timeline, and engineering goals..."
                    className="w-full px-4 py-3 rounded-xl bg-[#060911] border border-slate-800 focus:border-cyan-400 focus:outline-none text-sm text-white placeholder-slate-600 transition resize-none"
                  />
                </div>

                {formStatus.type !== 'idle' && (
                  <div
                    className={`p-3.5 rounded-xl text-xs font-medium border ${
                      formStatus.type === 'success'
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                    }`}
                  >
                    {formStatus.message}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 hover:from-cyan-400 hover:to-violet-500 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20 transition-all"
                >
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-20 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
            <div>
              © {new Date().getFullYear()} Pawan Tiwari. Built with React.js &amp; Tailwind CSS.
            </div>
            <div className="flex items-center gap-4">
              <span className="text-emerald-400">● React • Next.js • React Native • Electron</span>
              <span>MCA • 6+ Yrs</span>
            </div>
          </footer>
        </div>
      </section>

      {/* ==================================================================== */}
      {/* PROJECT DETAIL MODAL / DRAWER                                        */}
      {/* ==================================================================== */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0b101d] border border-slate-700/80 shadow-2xl p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-5">
              <div>
                <span
                  className={`inline-block text-xs font-mono px-3 py-1 rounded-full border mb-2.5 ${selectedProject.badgeBg}`}
                >
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
                className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Live Simulator Widget */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5 text-cyan-400" />
                Interactive Architecture Telemetry &amp; Preview
              </div>
              <ProjectInteractivePreview project={selectedProject} />
            </div>

            {/* Benchmark Metrics */}
            <div className="grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((m) => (
                <div
                  key={m.label}
                  className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 text-center"
                >
                  <div className="text-lg sm:text-xl font-bold font-mono text-cyan-300">
                    {m.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{m.label}</div>
                </div>
              ))}
            </div>

            {/* System Architecture Highlights */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono uppercase tracking-wider text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                System Architecture &amp; Engineering Highlights
              </h4>
              <ul className="space-y-2.5">
                {selectedProject.architectureHighlights.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed bg-slate-900/50 p-3 rounded-xl border border-slate-800/80"
                  >
                    <span className="font-mono text-xs text-cyan-400 mt-0.5">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
                Production Stack
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-lg bg-slate-900 border border-slate-700 text-slate-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Footer Links */}
            <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-700 text-sm font-medium text-white flex items-center gap-2 transition"
              >
                <Github className="w-4 h-4" />
                Architecture Source
              </a>
              <a
                href={selectedProject.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm flex items-center gap-2 transition"
              >
                Launch Live Deployment
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}