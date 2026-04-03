import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Brain,
  Activity,
  CheckCircle2,
  XCircle,
  Terminal,
  BarChart3,
  ShieldAlert,
  Server,
  Globe,
  Network,
  GitMerge,
  Gauge,
  Check,
  Building2,
  Lock,
  Cpu,
  Users,
  MessageSquare,
  Menu,
  X,
  LayoutDashboard,
  Bell,
  Settings,
  CornerDownRight,
  Sparkles,
  Route,
} from 'lucide-react';
import { Logo } from './Logo';

interface LandingProps {
  onEnter: () => void;
}

const CONSOLE_AREAS = [
  {
    icon: LayoutDashboard,
    name: 'Overview',
    desc: 'SLO strip, AI system brief, primary investigation, ranked issues.',
    color: 'text-blue-400',
  },
  {
    icon: Network,
    name: 'System Graph',
    desc: 'Service topology and dependencies—open from an issue with focus.',
    color: 'text-violet-400',
  },
  {
    icon: GitMerge,
    name: 'Dataflow',
    desc: 'Request paths and traces (e.g. auth → DB) without tab-hopping.',
    color: 'text-purple-400',
  },
  {
    icon: Gauge,
    name: 'Performance',
    desc: 'Latency and resource views tied to the same incident window.',
    color: 'text-orange-400',
  },
  {
    icon: Terminal,
    name: 'Logs',
    desc: 'Terminal-style viewer, filters, search—deep link from evidence.',
    color: 'text-emerald-400',
  },
  {
    icon: BarChart3,
    name: 'Analyze',
    desc: 'Trends and breakdowns to see error shape across the fleet.',
    color: 'text-cyan-400',
  },
  {
    icon: Bell,
    name: 'Alerts',
    desc: 'Active incidents linked back to issues and remediation context.',
    color: 'text-amber-400',
  },
  {
    icon: Settings,
    name: 'Settings & help',
    desc: 'Environment switching, on-call hints, and guided help.',
    color: 'text-gray-400',
  },
] as const;

export default function Landing({ onEnter }: LandingProps) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const navLinkClass =
    'text-sm font-medium text-gray-400 hover:text-gray-200 transition-colors focus:outline-none focus-visible:text-white focus-visible:underline underline-offset-4';

  const closeMobileAnd = (fn: () => void) => () => {
    setMobileNavOpen(false);
    fn();
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-gray-200 selection:bg-blue-500/30 overflow-x-hidden font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-gray-800/90 bg-[#0D1117]/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Logo className="w-8 h-8 shrink-0" />
            <span className="text-lg sm:text-xl font-bold text-gray-100 tracking-tight truncate">ExplainOps</span>
            <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-amber-500/10 text-amber-200/90 border border-amber-500/20">
              Demo
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#console" className={navLinkClass}>
              Product
            </a>
            <a href="#tour" className={navLinkClass}>
              Tour
            </a>
            <a href="#demo-walkthrough" className={navLinkClass}>
              Try the demo
            </a>
            <a href="#how-it-works" className={navLinkClass}>
              How it works
            </a>
            <a href="#compare" className={navLinkClass}>
              Compare
            </a>
            <a href="#pricing" className={navLinkClass}>
              Pricing
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              className="hidden md:inline text-sm font-medium text-gray-400 hover:text-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/60 rounded-md px-2 py-1"
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={onEnter}
              className="px-3 sm:px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
            >
              Launch app
            </button>
            <button
              type="button"
              className="md:hidden p-2 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/80 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/50"
              aria-expanded={mobileNavOpen}
              aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMobileNavOpen((o) => !o)}
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-gray-800 bg-[#0D1117] px-4 py-4 flex flex-col gap-1 shadow-lg">
            {[
              ['#console', 'Product'],
              ['#tour', 'Tour'],
              ['#demo-walkthrough', 'Try the demo'],
              ['#how-it-works', 'How it works'],
              ['#compare', 'Compare'],
              ['#pricing', 'Pricing'],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="py-3 text-sm font-medium text-gray-300 hover:text-white border-b border-gray-800/80 last:border-0"
                onClick={() => setMobileNavOpen(false)}
              >
                {label}
              </a>
            ))}
            <button
              type="button"
              onClick={closeMobileAnd(onEnter)}
              className="mt-3 w-full py-3 rounded-lg bg-blue-600 text-white text-sm font-semibold"
            >
              Launch app
            </button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[min(90vw,720px)] h-[min(90vw,720px)] bg-blue-600/15 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-[80px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-center lg:text-left"
          >
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-sm font-medium">
                <Sparkles className="w-4 h-4 shrink-0" aria-hidden />
                Plain-language root cause
              </span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800/80 border border-gray-700 text-gray-400 text-sm">
                <Server className="w-4 h-4 shrink-0" aria-hidden />
                Built for containers
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-50 tracking-tight mb-6 leading-[1.1]">
              Stop guessing
              <span className="text-gray-500">.</span>
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-gray-100 to-gray-400">
                Start knowing.
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-gray-400 mb-4 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              ExplainOps is an ops console concept that turns noisy alerts and log floods into{' '}
              <strong className="text-gray-300 font-semibold">one coherent story</strong>: what broke, what it
              touched, and what to check next—without jumping across ten tabs.
            </p>
            <p className="text-sm text-gray-500 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              This build is an <span className="text-gray-400">interactive demo</span> with mock issues, metrics, and
              graphs. Wire it to real Docker ingest and an AI backend when you are ready.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3">
              <button
                type="button"
                onClick={onEnter}
                className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-base font-semibold rounded-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(37,99,235,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              >
                Open the console <ArrowRight className="w-5 h-5" aria-hidden />
              </button>
              <a
                href="#demo-walkthrough"
                className="px-8 py-4 bg-[#161B22] hover:bg-gray-800/90 border border-gray-700 text-gray-200 text-base font-medium rounded-xl transition-colors text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              >
                See the demo path
              </a>
            </div>
          </motion.div>

          {/* Console preview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="relative max-w-lg mx-auto w-full"
          >
            <div className="absolute -inset-1 bg-gradient-to-br from-blue-500/20 via-transparent to-violet-500/20 rounded-2xl blur-xl opacity-80" />
            <div className="relative rounded-xl border border-gray-700/90 bg-[#161B22] shadow-2xl shadow-black/50 overflow-hidden text-left">
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-gray-800 bg-[#0D1117]/90">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                </span>
                <span className="text-[11px] font-mono text-gray-500 truncate flex-1 text-center sm:text-left">
                  explainops — Production (demo)
                </span>
              </div>
              <div className="flex min-h-[280px]">
                <div className="w-12 sm:w-14 shrink-0 border-r border-gray-800 bg-[#0D1117] py-3 flex flex-col items-center gap-2">
                  <div className="p-1.5 rounded-md bg-gray-800 text-blue-400" title="Overview">
                    <LayoutDashboard className="w-4 h-4" />
                  </div>
                  <div className="p-1.5 rounded-md text-gray-600">
                    <Network className="w-4 h-4" />
                  </div>
                  <div className="p-1.5 rounded-md text-gray-600">
                    <GitMerge className="w-4 h-4" />
                  </div>
                  <div className="p-1.5 rounded-md text-gray-600">
                    <Terminal className="w-4 h-4" />
                  </div>
                  <div className="p-1.5 rounded-md text-gray-600">
                    <Bell className="w-4 h-4" />
                  </div>
                </div>
                <div className="flex-1 p-4 sm:p-5 flex flex-col min-w-0">
                  <div className="flex items-center gap-2 mb-3">
                    <Brain className="w-4 h-4 text-blue-400 shrink-0" aria-hidden />
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">AI system brief</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">
                    Primary bottleneck:{' '}
                    <code className="text-blue-300 bg-blue-500/10 px-1 py-0.5 rounded text-xs">auth-service</code> tied
                    to{' '}
                    <code className="text-blue-300 bg-blue-500/10 px-1 py-0.5 rounded text-xs">postgres-db</code>{' '}
                    instability—connection refused and restart loop. Gateway p95 elevated; correlate in{' '}
                    <span className="text-gray-400">Dataflow</span> and <span className="text-gray-400">Logs</span>.
                  </p>
                  <div className="mt-auto space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <span className="text-[10px] font-mono px-2 py-1 rounded-md bg-red-500/15 text-red-300 border border-red-500/25">
                        ISSUE-001
                      </span>
                      <span className="text-[10px] px-2 py-1 rounded-md bg-gray-800 text-gray-400 border border-gray-700">
                        Primary investigation
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={onEnter}
                      className="w-full py-2.5 rounded-lg bg-blue-600/90 hover:bg-blue-600 text-white text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-inset"
                    >
                      Open ISSUE-001 in the app
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <p className="text-center lg:text-right text-xs text-gray-600 mt-3 font-mono">
              Mock data · same narrative across Overview, Logs, Graph, Dataflow, Performance, Alerts
            </p>
          </motion.div>
        </div>
      </section>

      {/* Capability grid — mirrors real app */}
      <section id="console" className="py-16 sm:py-20 px-4 sm:px-6 border-t border-gray-800/90 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-12 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 mb-3">One console, the whole incident</h2>
            <p className="text-gray-400 leading-relaxed">
              The demo app is organized like the product vision: surface the story on{' '}
              <strong className="text-gray-300 font-medium">Overview</strong>, then drill into topology, traces,
              performance, logs, and alerts—each view shares the same mock incident so the walkthrough feels real.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CONSOLE_AREAS.map(({ icon: Icon, name, desc, color }) => (
              <div
                key={name}
                className="rounded-xl border border-gray-800/80 bg-[#161B22]/80 p-5 hover:border-gray-700 transition-colors"
              >
                <Icon className={`w-5 h-5 ${color} mb-3`} aria-hidden />
                <h3 className="text-sm font-semibold text-gray-100 mb-1.5">{name}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Demo walkthrough */}
      <section id="demo-walkthrough" className="py-16 sm:py-20 px-4 sm:px-6 bg-[#161B22] border-t border-gray-800/90">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-sm font-medium mb-4">
              <Route className="w-4 h-4" aria-hidden />
              Guided demo path
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-100 mb-3">Follow ISSUE-001 end to end</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              The mock scenario is centered on <span className="text-gray-300 font-mono text-sm">auth-service</span> and{' '}
              <span className="text-gray-300 font-mono text-sm">postgres-db</span>. Numbers and labels stay consistent
              as you move between tabs.
            </p>
          </div>
          <ol className="space-y-4">
            {[
              {
                step: '1',
                title: 'Launch the app',
                body: 'Land on Overview—scan the AI system brief and open the primary investigation (ISSUE-001).',
              },
              {
                step: '2',
                title: 'Issue detail',
                body: 'Review hypotheses, timeline, evidence, log excerpts, and playbook steps. Jump out to Logs, System Graph, or Dataflow from the same screen.',
              },
              {
                step: '3',
                title: 'Correlate across views',
                body: 'In Logs, try searching for connection issues. Open the graph with focus on auth-service. In Dataflow, inspect the default trace (auth → DB pool failure).',
              },
              {
                step: '4',
                title: 'Alerts',
                body: 'Under Active incidents, open the linked incident to snap back to the same issue detail.',
              },
            ].map((item) => (
              <li
                key={item.step}
                className="flex gap-4 p-5 rounded-xl border border-gray-800 bg-[#0D1117]/80 hover:border-gray-700 transition-colors"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300 font-bold text-sm border border-blue-500/25">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-base font-semibold text-gray-100 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={onEnter}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B22]"
            >
              Start at Overview
            </button>
          </div>
        </div>
      </section>

      {/* Social strip — reframed */}
      <section className="py-10 border-y border-gray-800/90 bg-[#0D1117]/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-6">Designed with teams who ship on containers</p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 opacity-45 grayscale text-gray-400">
            <div className="text-lg font-bold font-serif">AcmeCorp</div>
            <div className="text-lg font-bold tracking-tighter">
              GLOBAL<span className="font-light">NET</span>
            </div>
            <div className="text-lg font-bold italic">TechFlow</div>
            <div className="text-lg font-bold uppercase">Nexus</div>
            <div className="text-lg font-bold font-mono">sys.admin</div>
          </div>
        </div>
      </section>

      {/* Dashboard Tour Sections */}
      <section id="tour" className="py-20 sm:py-28 px-4 sm:px-6 bg-[#161B22]">
        <div className="max-w-6xl mx-auto space-y-24 sm:space-y-32">
          {/* Section 1: Overview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center gap-10 md:gap-14"
          >
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                <Brain className="w-4 h-4" aria-hidden /> AI + issues
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Symptoms tied to a story</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Overview combines SLO-style signals with an <strong className="text-gray-300 font-medium">AI system brief</strong> and a ranked issue list. You see not only that something is red, but how it connects to dependencies and user-visible impact—before you open a single log tab.
              </p>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-blue-500/15 blur-[56px] rounded-full" />
              <div className="relative bg-[#0D1117] border border-gray-800 rounded-xl p-6 shadow-2xl">
                <div className="flex items-center gap-3 mb-4 border-b border-gray-800 pb-4">
                  <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
                    <ShieldAlert className="w-5 h-5" aria-hidden />
                  </div>
                  <div>
                    <h4 className="text-gray-100 font-bold">
                      auth-service{' '}
                      <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded ml-2">critical</span>
                    </h4>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm text-gray-500">Root cause</div>
                  <div className="text-sm text-gray-200 bg-[#161B22] p-3 rounded-lg border border-gray-800 flex gap-2 items-start">
                    <CornerDownRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden />
                    <span>Postgres connection refused; dependency in restart loop.</span>
                  </div>
                  <div className="text-sm text-gray-500 mt-2">Impact</div>
                  <div className="text-sm text-gray-200 bg-[#161B22] p-3 rounded-lg border border-gray-800 flex gap-2 items-start">
                    <CornerDownRight className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" aria-hidden />
                    <span>Elevated login failures and gateway latency on the demo path.</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section 2: System Graph & Dataflow */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-14"
          >
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium">
                <Network className="w-4 h-4" aria-hidden /> Topology & traces
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Graph for structure, dataflow for paths</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                <strong className="text-gray-300 font-medium">System Graph</strong> shows how services relate;{' '}
                <strong className="text-gray-300 font-medium">Dataflow</strong> follows requests and traces so you can
                see where latency or errors concentrate on a single path. In the demo, deep links from an issue keep you
                in the same narrative.
              </p>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-purple-500/15 blur-[56px] rounded-full" />
              <div className="relative bg-[#0D1117] border border-gray-800 rounded-xl p-6 shadow-2xl h-[280px] sm:h-[300px] overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808010_1px,transparent_1px),linear-gradient(to_bottom,#80808010_1px,transparent_1px)] bg-[size:22px_22px]" />
                <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
                  <motion.path
                    d="M 100 150 Q 200 100 300 150"
                    stroke="#3B82F6"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [0, -24] }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  />
                  <motion.path
                    d="M 300 150 Q 400 200 500 150"
                    stroke="#EF4444"
                    strokeWidth="2"
                    fill="none"
                    strokeDasharray="6 6"
                    animate={{ strokeDashoffset: [0, -24] }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                  />
                </svg>
                <div className="relative z-10 flex gap-12 sm:gap-16">
                  <div className="w-14 h-14 bg-blue-500/10 border border-blue-500/50 rounded-xl flex items-center justify-center">
                    <Globe className="text-blue-400 w-6 h-6" aria-hidden />
                  </div>
                  <div className="w-14 h-14 bg-purple-500/10 border border-purple-500/50 rounded-xl flex items-center justify-center">
                    <Activity className="text-purple-400 w-6 h-6" aria-hidden />
                  </div>
                  <div className="w-14 h-14 bg-red-500/20 border border-red-500 rounded-xl flex items-center justify-center animate-pulse">
                    <Server className="text-red-400 w-6 h-6" aria-hidden />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section 3: Performance */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row items-center gap-10 md:gap-14"
          >
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium">
                <Gauge className="w-4 h-4" aria-hidden /> Performance
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Latency in the same incident window</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                The Performance view in the demo highlights slow requests and resource pressure aligned with the same mock incident—so you can connect user-visible slowness to dependency behavior, not a disconnected chart.
              </p>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-orange-500/15 blur-[56px] rounded-full" />
              <div className="relative bg-[#0D1117] border border-gray-800 rounded-xl p-6 shadow-2xl">
                <div className="mb-4 flex justify-between items-center gap-2">
                  <span className="text-sm font-bold text-gray-200 truncate">GET /api/v1/users/me</span>
                  <span className="text-xs font-mono text-orange-400 bg-orange-400/10 px-2 py-1 rounded shrink-0">slow</span>
                </div>
                <div className="space-y-3">
                  <div className="relative h-6 bg-[#161B22] rounded border border-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      transition={{ duration: 0.9 }}
                      className="absolute top-0 bottom-0 left-0 bg-blue-500/50 rounded-l"
                    />
                    <span className="absolute inset-y-0 left-2 flex items-center text-[10px] text-gray-300 font-mono truncate pr-2">
                      API gateway
                    </span>
                  </div>
                  <div className="relative h-6 bg-[#161B22] rounded border border-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '78%' }}
                      transition={{ duration: 0.9, delay: 0.15 }}
                      className="absolute top-0 bottom-0 left-[8%] bg-purple-500/50 rounded"
                    />
                    <span className="absolute inset-y-0 left-[10%] flex items-center text-[10px] text-gray-300 font-mono truncate pr-2">
                      auth-service
                    </span>
                  </div>
                  <div className="relative h-6 bg-[#161B22] rounded border border-gray-800">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '55%' }}
                      transition={{ duration: 0.9, delay: 0.3 }}
                      className="absolute top-0 bottom-0 left-[28%] bg-red-500/50 rounded shadow-[0_0_10px_rgba(239,68,68,0.45)]"
                    />
                    <span className="absolute inset-y-0 left-[30%] flex items-center text-[10px] text-white font-mono font-semibold truncate pr-2">
                      postgres-db (wait)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Section 4: Analyze & Logs */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row-reverse items-center gap-10 md:gap-14"
          >
            <div className="flex-1 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium">
                <BarChart3 className="w-4 h-4" aria-hidden /> Analyze & logs
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Trends when you need breadth, lines when you need proof</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                <strong className="text-gray-300 font-medium">Analyze</strong> helps you see error shape over time;{' '}
                <strong className="text-gray-300 font-medium">Logs</strong> gives a filterable, terminal-like stream when
                you need the exact stack trace or container line. Both are wired in the demo to jump from issue context.
              </p>
            </div>
            <div className="flex-1 w-full relative">
              <div className="absolute inset-0 bg-emerald-500/10 blur-[56px] rounded-full" />
              <div className="relative bg-[#0D1117] border border-gray-800 rounded-xl p-6 shadow-2xl">
                <div className="flex items-center gap-2 mb-4 text-sm text-gray-400 border-b border-gray-800 pb-2">
                  <Terminal className="w-4 h-4 shrink-0" aria-hidden /> auth-service — tail
                </div>
                <div className="font-mono text-[11px] sm:text-xs space-y-2">
                  <div className="text-gray-500">
                    2026-04-03 12:00:01 <span className="text-blue-400">[INFO]</span> listening :8080
                  </div>
                  <div className="text-gray-500">
                    2026-04-03 12:00:06 <span className="text-blue-400">[INFO]</span> pool connect ok
                  </div>
                  <div className="text-gray-500">
                    2026-04-03 12:05:12 <span className="text-red-400">[ERROR]</span> connect ECONNREFUSED postgres:5432
                  </div>
                  <div className="text-gray-500 pl-2 border-l-2 border-red-500/30 text-gray-500">
                    at TCPConnectWrap.afterConnect…
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-gray-800/90 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14 sm:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">How it fits together</h2>
            <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
              The live UI is a <strong className="text-gray-300 font-medium">front-end prototype</strong>. The sections
              below describe the product direction: lightweight access to container and log telemetry, streaming
              correlation, and optional AI summarization—without asking every team to build bespoke dashboards first.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-[#161B22] border border-gray-800 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Terminal className="w-24 h-24" aria-hidden />
              </div>
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-6 border border-blue-500/20">
                <span className="text-blue-400 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold text-gray-200 mb-3">Connect the environment</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Target: a small agent or daemon with read-only Docker access, environment tags, and clear boundaries—so
                you can scope Production vs Staging the same way the demo shell does.
              </p>
            </div>

            <div className="bg-[#161B22] border border-gray-800 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Cpu className="w-24 h-24" aria-hidden />
              </div>
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl flex items-center justify-center mb-6 border border-purple-500/20">
                <span className="text-purple-400 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold text-gray-200 mb-3">Stream and correlate</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Ingest logs, lifecycle events, and traces where available; normalize IDs so graphs, dataflow, and log
                lines point at the same incident—not three different tickets.
              </p>
            </div>

            <div className="bg-[#161B22] border border-gray-800 rounded-2xl p-8 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <Brain className="w-24 h-24" aria-hidden />
              </div>
              <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center mb-6 border border-emerald-500/20">
                <span className="text-emerald-400 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold text-gray-200 mb-3">Explain and act</h3>
              <p className="text-gray-400 leading-relaxed text-sm">
                Surface ranked hypotheses, evidence, and next steps—optionally LLM-assisted—while keeping humans in the
                loop for remediation and runbooks.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section id="compare" className="py-20 sm:py-24 px-4 sm:px-6 bg-[#161B22] border-t border-gray-800/90">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">Dashboards vs. explanations</h2>
            <p className="text-gray-400">ExplainOps is positioned as a layer that emphasizes narrative and action—not chart sprawl alone.</p>
          </div>

          <div className="bg-[#0D1117] border border-gray-800 rounded-2xl overflow-hidden shadow-xl">
            <div className="grid grid-cols-1 sm:grid-cols-3 border-b border-gray-800 bg-[#161B22]">
              <div className="p-4 sm:p-6 font-semibold text-gray-400 text-sm sm:text-base">Capability</div>
              <div className="p-4 sm:p-6 font-semibold text-gray-400 border-t sm:border-t-0 sm:border-l border-gray-800 text-sm sm:text-base">
                Typical stacks
              </div>
              <div className="p-4 sm:p-6 font-bold text-blue-400 border-t sm:border-t-0 sm:border-l border-gray-800 bg-blue-500/5 text-sm sm:text-base">
                ExplainOps direction
              </div>
            </div>

            {[
              {
                label: 'First answer',
                old: 'You stitch metrics, logs, and traces yourself',
                new: 'Issue-centric overview + AI system brief in one place',
              },
              {
                label: 'Topology & traces',
                old: 'Separate tools or custom maps',
                new: 'Graph + dataflow aligned to the same services',
              },
              {
                label: 'Deep dive',
                old: 'Context switching across vendors',
                new: 'Logs, analyze, and alerts linked from issue detail',
              },
              {
                label: 'Query friction',
                old: 'DSL or query languages for every view',
                new: 'Guided filters and search; explanations in prose',
              },
              {
                label: 'On-call clarity',
                old: '“What chart do I open now?”',
                new: 'Primary investigation + playbook-style next steps',
              },
            ].map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-1 sm:grid-cols-3 border-b border-gray-800 last:border-0 hover:bg-gray-800/15 transition-colors"
              >
                <div className="p-4 sm:p-6 text-gray-300 font-medium text-sm sm:text-base flex items-center">{row.label}</div>
                <div className="p-4 sm:p-6 text-gray-500 border-t sm:border-t-0 sm:border-l border-gray-800 flex items-start gap-3 text-sm sm:text-base">
                  <XCircle className="w-5 h-5 text-red-500/45 shrink-0 mt-0.5 hidden sm:block" aria-hidden />
                  {row.old}
                </div>
                <div className="p-4 sm:p-6 text-gray-200 border-t sm:border-t-0 sm:border-l border-gray-800 bg-blue-500/5 flex items-start gap-3 font-medium text-sm sm:text-base">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500/90 shrink-0 mt-0.5 hidden sm:block" aria-hidden />
                  {row.new}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 sm:py-24 px-4 sm:px-6 border-t border-gray-800/90 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-100 mb-4">Illustrative tiers</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Pricing here is a <strong className="text-gray-300 font-medium">placeholder story</strong> for the landing page. Replace with your real packaging when you ship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
            <div className="bg-[#161B22] border border-gray-800 rounded-2xl p-8 flex flex-col">
              <h3 className="text-xl font-bold text-gray-200 mb-2">Developer</h3>
              <p className="text-gray-400 text-sm mb-6">Local demo and small setups.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-100">$0</span>
                <span className="text-gray-500"> / demo</span>
              </div>
              <button
                type="button"
                onClick={onEnter}
                className="w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-xl transition-colors mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
              >
                Open demo
              </button>
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Interactive console (mock data)
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Full ISSUE-001 walkthrough
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> All tabs: graph, dataflow, logs…
                </div>
              </div>
            </div>

            <div className="bg-[#161B22] border-2 border-blue-500 rounded-2xl p-8 flex flex-col relative md:-translate-y-2 shadow-[0_0_32px_rgba(37,99,235,0.12)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Team
              </div>
              <h3 className="text-xl font-bold text-gray-200 mb-2">Team</h3>
              <p className="text-gray-400 text-sm mb-6">For when you connect real hosts and retention.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-100">$49</span>
                <span className="text-gray-500"> / mo / user</span>
              </div>
              <button
                type="button"
                onClick={onEnter}
                className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors mb-8 shadow-lg shadow-blue-500/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B22]"
              >
                Try the demo console
              </button>
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Multi-host roadmap
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Longer retention (planned)
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Slack / PagerDuty (planned)
                </div>
              </div>
            </div>

            <div className="bg-[#161B22] border border-gray-800 rounded-2xl p-8 flex flex-col">
              <h3 className="text-xl font-bold text-gray-200 mb-2">Enterprise</h3>
              <p className="text-gray-400 text-sm mb-6">SSO, on-prem, and compliance conversations.</p>
              <div className="mb-6">
                <span className="text-4xl font-extrabold text-gray-100">Custom</span>
              </div>
              <button
                type="button"
                className="w-full py-3 px-4 bg-gray-800 hover:bg-gray-700 text-white font-medium rounded-xl transition-colors mb-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500"
              >
                Contact sales
              </button>
              <div className="space-y-4 flex-1">
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> VPC / on-prem options
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> RBAC & audit
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-300">
                  <Check className="w-4 h-4 text-blue-400 shrink-0" aria-hidden /> Custom models & runbooks
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 border-t border-gray-800/90 bg-[#161B22]">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-16">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-800 border border-gray-700 text-gray-300 text-sm font-medium">
                <Building2 className="w-4 h-4" aria-hidden /> Enterprise
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-100">Serious incidents need serious boundaries</h2>
              <p className="text-lg text-gray-400 leading-relaxed">
                Logs and traces are sensitive. An enterprise-grade ExplainOps would pair explanation quality with data
                residency, access control, and deployment choice—so teams get clarity without trading off policy.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  className="px-6 py-3 bg-gray-100 hover:bg-white text-gray-900 font-semibold rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B22]"
                >
                  Security overview (placeholder)
                </button>
              </div>
            </div>

            <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="bg-[#0D1117] border border-gray-800 p-6 rounded-xl">
                <Lock className="w-8 h-8 text-blue-400 mb-4" aria-hidden />
                <h4 className="text-gray-200 font-bold mb-2">Compliance posture</h4>
                <p className="text-sm text-gray-400">SOC2-style practices and audit trails when you sell to regulated buyers.</p>
              </div>
              <div className="bg-[#0D1117] border border-gray-800 p-6 rounded-xl">
                <Server className="w-8 h-8 text-blue-400 mb-4" aria-hidden />
                <h4 className="text-gray-200 font-bold mb-2">Deployment choice</h4>
                <p className="text-sm text-gray-400">SaaS, VPC, or on-prem for the full stack including inference boundaries.</p>
              </div>
              <div className="bg-[#0D1117] border border-gray-800 p-6 rounded-xl">
                <Users className="w-8 h-8 text-blue-400 mb-4" aria-hidden />
                <h4 className="text-gray-200 font-bold mb-2">RBAC</h4>
                <p className="text-sm text-gray-400">Map roles to environments and namespaces; on-call read-only like the demo banner.</p>
              </div>
              <div className="bg-[#0D1117] border border-gray-800 p-6 rounded-xl">
                <Brain className="w-8 h-8 text-blue-400 mb-4" aria-hidden />
                <h4 className="text-gray-200 font-bold mb-2">Your vocabulary</h4>
                <p className="text-sm text-gray-400">Tune summaries on your services, runbooks, and past incidents.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 border-t border-gray-800/90 bg-[#0D1117]">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl font-bold text-gray-100 mb-4">FAQ</h2>
            <p className="text-gray-500 text-sm">Straight answers for evaluators of the demo.</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: 'Does this connect to my Docker host today?',
                a: 'No. The current UI uses mock issues, logs, and graphs to show the intended experience. Wiring a collector and live streams is the next engineering step.',
              },
              {
                q: 'What is the AI doing in the demo?',
                a: 'Copy and rankings are static mock data. A production build could send curated log and event context to an LLM—or use rules plus embeddings—always with your retention and redaction policies.',
              },
              {
                q: 'Does ExplainOps need my source code?',
                a: 'The product direction targets container telemetry and logs, not repository access. You stay in control of what leaves the boundary.',
              },
              {
                q: 'Kubernetes?',
                a: 'The narrative is Docker-first; Kubernetes via DaemonSet or agents is a natural extension for the same console story.',
              },
            ].map((faq, i) => (
              <div key={i} className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
                <h4 className="text-lg font-semibold text-gray-200 mb-2 flex items-start gap-3">
                  <MessageSquare className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" aria-hidden />
                  {faq.q}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed ml-0 sm:ml-8">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 sm:py-24 px-4 sm:px-6 relative overflow-hidden border-t border-gray-800/90">
        <div className="absolute inset-0 bg-blue-600/[0.06]" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100 mb-4">Explore the console</h2>
          <p className="text-lg text-gray-400 mb-8 leading-relaxed">
            Walk the ISSUE-001 path in the mock app—Overview through Alerts—and see if the story matches how your team
            wants to run incidents.
          </p>
          <button
            type="button"
            onClick={onEnter}
            className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white text-lg font-semibold rounded-xl transition-all hover:scale-[1.02] shadow-[0_0_24px_rgba(37,99,235,0.35)] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
          >
            Launch ExplainOps
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 sm:py-12 border-t border-gray-800/90 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Logo className="w-6 h-6 opacity-60 grayscale" />
            <span className="text-gray-500 font-semibold">ExplainOps</span>
            <span className="text-gray-600 text-sm">· demo UI</span>
          </div>
          <div className="flex flex-wrap justify-center gap-4 sm:gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-gray-300 transition-colors focus:outline-none focus-visible:underline">
              Terms
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors focus:outline-none focus-visible:underline">
              Privacy
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors focus:outline-none focus-visible:underline">
              Security
            </a>
            <a href="#" className="hover:text-gray-300 transition-colors focus:outline-none focus-visible:underline">
              Contact
            </a>
          </div>
          <div className="text-sm text-gray-600">© 2026</div>
        </div>
      </footer>
    </div>
  );
}
