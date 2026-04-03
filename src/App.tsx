import React, { useState, useCallback, useEffect, useRef } from 'react';
import { mockIssues, mvpContext } from './data/mockData';
import Home from './components/Home';
import IssueDetail from './components/IssueDetail';
import SystemGraph from './components/SystemGraph';
import Dataflow from './components/Dataflow';
import Performance from './components/Performance';
import LogsView from './components/LogsView';
import Analyze from './components/Analyze';
import Alerts from './components/Alerts';
import Settings from './components/Settings';
import HelpCenter from './components/HelpCenter';
import Landing from './components/Landing';
import { Logo } from './components/Logo';
import { LayoutDashboard, Settings as SettingsIcon, Terminal as TerminalIcon, Network, Bell, GitMerge, BarChart2, ChevronDown, Plus, X, HelpCircle, Gauge } from 'lucide-react';

type Tab = 'overview' | 'graph' | 'dataflow' | 'performance' | 'logs' | 'analyze' | 'alerts' | 'settings' | 'help';

const TAB_LABELS: Record<Tab, string> = {
  overview: 'Overview',
  graph: 'System Graph',
  dataflow: 'Dataflow',
  performance: 'Performance',
  logs: 'Logs',
  analyze: 'Analyze',
  alerts: 'Alerts',
  settings: 'Settings',
  help: 'Help Center',
};

const navBtn =
  'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B22]';

export default function App() {
  const [showLanding, setShowLanding] = useState(true);
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const [logFilterService, setLogFilterService] = useState<string | null>(null);
  const [logSearchQuery, setLogSearchQuery] = useState<string>('');
  const [logsContextSubtitle, setLogsContextSubtitle] = useState<string | null>(null);
  const [graphFocusNodeId, setGraphFocusNodeId] = useState<string | null>(null);
  const [dataflowTraceId, setDataflowTraceId] = useState<string | null>(null);

  const [environments, setEnvironments] = useState(['Production', 'Staging', 'Dev']);
  const [activeEnv, setActiveEnv] = useState('Production');
  const [showEnvDropdown, setShowEnvDropdown] = useState(false);
  const [showEnvModal, setShowEnvModal] = useState(false);
  const [newEnvName, setNewEnvName] = useState('');

  const envMenuRef = useRef<HTMLDivElement>(null);
  const selectedIssue = mockIssues.find(i => i.id === selectedIssueId);

  const pageTitle =
    activeTab === 'overview' && selectedIssueId && selectedIssue
      ? { primary: selectedIssue.service, secondary: selectedIssueId }
      : { primary: TAB_LABELS[activeTab], secondary: null as string | null };

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!showEnvDropdown) return;
      if (envMenuRef.current && !envMenuRef.current.contains(e.target as Node)) {
        setShowEnvDropdown(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [showEnvDropdown]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowEnvDropdown(false);
        setShowEnvModal(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const handleViewLogs = (service: string | null, query: string = '', contextSubtitle?: string | null) => {
    setLogFilterService(service);
    setLogSearchQuery(query);
    setLogsContextSubtitle(contextSubtitle ?? null);
    setActiveTab('logs');
  };

  const handleOpenIssueFromAlert = (issueId: string) => {
    setSelectedIssueId(issueId);
    setActiveTab('overview');
  };

  const handleGraphFocusApplied = useCallback(() => setGraphFocusNodeId(null), []);
  const handleDataflowTraceApplied = useCallback(() => setDataflowTraceId(null), []);

  const handleAddEnv = (e: React.FormEvent) => {
    e.preventDefault();
    if (newEnvName.trim()) {
      setEnvironments([...environments, newEnvName.trim()]);
      setActiveEnv(newEnvName.trim());
      setNewEnvName('');
      setShowEnvModal(false);
      setShowEnvDropdown(false);
    }
  };

  if (showLanding) {
    return <Landing onEnter={() => setShowLanding(false)} />;
  }

  return (
    <div className="min-h-screen bg-[#0D1117] text-gray-300 flex font-sans selection:bg-blue-500/30">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-gray-800/90 bg-[#161B22] flex flex-col" aria-label="Main navigation">
        <div className="p-6 flex items-center gap-3 border-b border-gray-800/90">
          <Logo className="w-8 h-8" aria-hidden />
          <div>
            <h1 className="text-xl font-bold text-gray-100 tracking-tight">ExplainOps</h1>
            <p className="text-[10px] text-gray-500 font-mono uppercase tracking-widest mt-0.5">v1.0.0-beta</p>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          <p className="px-3 pt-2 pb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">Workspace</p>
          <button
            type="button"
            onClick={() => { setSelectedIssueId(null); setActiveTab('overview'); }}
            aria-current={!selectedIssueId && activeTab === 'overview' ? 'page' : undefined}
            className={`${navBtn} ${
              !selectedIssueId && activeTab === 'overview' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0 opacity-90" />
            Overview
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('graph')}
            aria-current={activeTab === 'graph' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'graph' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <Network className="w-4 h-4 shrink-0 opacity-90" />
            System Graph
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('dataflow')}
            aria-current={activeTab === 'dataflow' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'dataflow' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <GitMerge className="w-4 h-4 shrink-0 opacity-90" />
            Dataflow
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('performance')}
            aria-current={activeTab === 'performance' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'performance' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <Gauge className="w-4 h-4 shrink-0 opacity-90" />
            Performance
          </button>
          <button
            type="button"
            onClick={() => { setLogFilterService(null); setLogSearchQuery(''); setLogsContextSubtitle(null); setActiveTab('logs'); }}
            aria-current={activeTab === 'logs' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'logs' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <TerminalIcon className="w-4 h-4 shrink-0 opacity-90" />
            Logs
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('analyze')}
            aria-current={activeTab === 'analyze' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'analyze' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <BarChart2 className="w-4 h-4 shrink-0 opacity-90" />
            Analyze
          </button>
        </nav>

        <div className="p-3 border-t border-gray-800/90 space-y-0.5">
          <p className="px-3 pt-1 pb-1 text-[10px] font-semibold uppercase tracking-wider text-gray-600">Account</p>
          <button
            type="button"
            onClick={() => setActiveTab('alerts')}
            aria-current={activeTab === 'alerts' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'alerts' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <Bell className="w-4 h-4 shrink-0 opacity-90" />
            Alerts
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('settings')}
            aria-current={activeTab === 'settings' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'settings' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <SettingsIcon className="w-4 h-4 shrink-0 opacity-90" />
            Settings
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('help')}
            aria-current={activeTab === 'help' ? 'page' : undefined}
            className={`${navBtn} ${
              activeTab === 'help' ? 'bg-gray-800/90 text-white shadow-sm shadow-black/20' : 'text-gray-400 hover:bg-gray-800/50 hover:text-gray-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0 opacity-90" />
            Help Center
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <div className="shrink-0 px-8 py-2 border-b border-amber-500/15 bg-amber-500/[0.07] text-center text-xs text-amber-200/95">
          Viewing as <span className="font-semibold text-amber-100">On-call</span>
          <span className="text-amber-200/70"> — read-only; changes require admin.</span>
        </div>
        {/* Topbar */}
        <header className="min-h-16 border-b border-gray-800/90 bg-[#0D1117]/95 backdrop-blur-sm flex flex-wrap items-center gap-y-2 py-2.5 px-6 sm:px-8 justify-between shrink-0 relative gap-x-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 min-w-0">
            <div className="relative" ref={envMenuRef}>
              <button
                type="button"
                onClick={() => setShowEnvDropdown(!showEnvDropdown)}
                aria-expanded={showEnvDropdown}
                aria-haspopup="listbox"
                aria-label={`Environment: ${activeEnv}. Open menu`}
                className="flex items-center gap-2 bg-[#161B22] border border-gray-700 hover:border-gray-600 px-3 py-2 rounded-lg text-sm font-medium text-gray-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
              >
                <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" aria-hidden />
                {activeEnv}
                <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform ${showEnvDropdown ? 'rotate-180' : ''}`} aria-hidden />
              </button>
              
              {showEnvDropdown && (
                <div
                  className="absolute top-full left-0 mt-2 w-52 bg-[#161B22] border border-gray-700 rounded-xl shadow-2xl shadow-black/40 z-50 overflow-hidden py-1"
                  role="listbox"
                  aria-label="Environments"
                >
                  <div className="p-1 space-y-0.5">
                    {environments.map(env => (
                      <button
                        type="button"
                        key={env}
                        role="option"
                        aria-selected={activeEnv === env}
                        onClick={() => { setActiveEnv(env); setShowEnvDropdown(false); }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors focus:outline-none focus-visible:bg-gray-800 ${
                          activeEnv === env ? 'bg-blue-500/15 text-blue-300' : 'text-gray-300 hover:bg-gray-800/80'
                        }`}
                      >
                        {env}
                      </button>
                    ))}
                    <div className="h-px bg-gray-800 my-1 mx-2" />
                    <button
                      type="button"
                      onClick={() => { setShowEnvModal(true); setShowEnvDropdown(false); }}
                      className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-400 hover:text-gray-200 hover:bg-gray-800/80 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-blue-500/40"
                    >
                      <Plus className="w-4 h-4 shrink-0" />
                      Add environment
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="hidden sm:block h-4 w-px bg-gray-800 shrink-0" aria-hidden />
            <div className="min-w-0 flex flex-col sm:flex-row sm:items-baseline gap-0.5 sm:gap-3">
              <div className="flex items-center gap-2 text-sm shrink-0">
                <span className="text-gray-500 hidden md:inline">Status</span>
                <span className="flex items-center gap-1.5 text-red-300 font-medium bg-red-500/10 px-2.5 py-1 rounded-full border border-red-500/25 text-xs sm:text-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" aria-hidden />
                  Degraded
                </span>
              </div>
              <span className="hidden sm:block text-gray-700 select-none" aria-hidden>
                /
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-100 truncate">{pageTitle.primary}</p>
                {pageTitle.secondary && (
                  <p className="text-xs font-mono text-gray-500 truncate">{pageTitle.secondary}</p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-end gap-x-4 gap-y-1 text-xs text-gray-500 font-mono">
            <span className="text-gray-400">Connected to local daemon</span>
            <span className="hidden sm:inline text-gray-700">|</span>
            <span>Last sync <span className="text-gray-300">{mvpContext.lastSyncLabel}</span></span>
            <span className="hidden md:inline">Collector <span className="text-green-400">{mvpContext.collectorStatus}</span></span>
            <span className="hidden lg:inline">{mvpContext.logIngestRate}</span>
            <span className="hidden lg:inline">Traces {mvpContext.traceSamplePercent}%</span>
            <span className="text-gray-600">Dropped {mvpContext.droppedEvents}</span>
          </div>
        </header>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-8">
          <div className="w-full max-w-6xl 2xl:max-w-7xl mx-auto h-full">
            {activeTab === 'overview' && !selectedIssueId && (
              <Home issues={mockIssues} onSelectIssue={setSelectedIssueId} />
            )}
            {activeTab === 'overview' && selectedIssueId && selectedIssue && (
              <IssueDetail 
                issue={selectedIssue} 
                onBack={() => setSelectedIssueId(null)} 
                onViewLogs={(service, query) =>
                  handleViewLogs(service, query ?? '', `Evidence window: ${mvpContext.analysisWindowLabel}`)
                }
                onOpenGraph={(nodeId) => {
                  setGraphFocusNodeId(nodeId);
                  setActiveTab('graph');
                }}
                onOpenDataflow={(traceId) => {
                  setDataflowTraceId(traceId);
                  setActiveTab('dataflow');
                }}
              />
            )}
            {activeTab === 'graph' && (
              <SystemGraph focusNodeId={graphFocusNodeId} onFocusApplied={handleGraphFocusApplied} />
            )}
            {activeTab === 'dataflow' && (
              <Dataflow focusTraceId={dataflowTraceId} onFocusTraceApplied={handleDataflowTraceApplied} />
            )}
            {activeTab === 'performance' && <Performance />}
            {activeTab === 'logs' && (
              <LogsView
                initialFilterService={logFilterService}
                initialSearchQuery={logSearchQuery}
                contextSubtitle={logsContextSubtitle ?? undefined}
              />
            )}
            {activeTab === 'analyze' && <Analyze onViewLogs={handleViewLogs} />}
            {activeTab === 'alerts' && <Alerts onOpenIssue={handleOpenIssueFromAlert} />}
            {activeTab === 'settings' && <Settings />}
            {activeTab === 'help' && <HelpCenter />}
          </div>
        </div>
      </main>

      {/* Add Environment Modal */}
      {showEnvModal && (
        <div
          className="fixed inset-0 bg-black/65 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          role="presentation"
          onMouseDown={(e) => e.target === e.currentTarget && setShowEnvModal(false)}
        >
          <div
            className="bg-[#161B22] border border-gray-800 rounded-xl w-full max-w-md shadow-2xl shadow-black/50 animate-in zoom-in-95 duration-200"
            role="dialog"
            aria-modal="true"
            aria-labelledby="env-modal-title"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-800">
              <h2 id="env-modal-title" className="text-xl font-bold text-gray-100">
                Add environment
              </h2>
              <button
                type="button"
                onClick={() => setShowEnvModal(false)}
                className="p-1 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddEnv} className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Environment Name</label>
                  <input 
                    type="text" 
                    value={newEnvName}
                    onChange={(e) => setNewEnvName(e.target.value)}
                    placeholder="e.g. Production-EU, Staging-2"
                    className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    autoFocus
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-1.5">Docker Host / API Endpoint</label>
                  <input 
                    type="text" 
                    placeholder="unix:///var/run/docker.sock"
                    className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-200 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>
              <div className="mt-8 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setShowEnvModal(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-gray-200 rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-600"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newEnvName.trim()}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#161B22]"
                >
                  Create environment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

