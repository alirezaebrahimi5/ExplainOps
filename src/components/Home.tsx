import React from 'react';
import { Issue, mvpContext, mockIssues } from '../data/mockData';
import {
  AlertTriangle,
  ChevronRight,
  ShieldAlert,
  Activity,
  Server,
  Brain,
  Gauge,
  GitMerge,
  Target,
  CornerDownRight,
} from 'lucide-react';

interface HomeProps {
  issues: Issue[];
  onSelectIssue: (id: string) => void;
}

export default function Home({ issues, onSelectIssue }: HomeProps) {
  const criticalCount = issues.filter((i) => i.status === 'critical').length;
  const primary = mockIssues.find((i) => i.id === mvpContext.primaryIssueId);
  const slo = mvpContext.slo;

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-4">
      <header className="space-y-1">
        <h2 className="text-2xl font-bold text-gray-100 tracking-tight">Overview</h2>
        <p className="text-gray-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          Root cause analysis and health signals for your container environment.
        </p>
      </header>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-4 hover:border-gray-700/90 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Error rate</p>
          <p className="text-xl font-bold text-red-400 mt-1">{slo.errorRatePct}%</p>
          <p className="text-xs text-red-400/80">+{slo.errorRateDeltaPct}% vs 1h</p>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-4 hover:border-gray-700/90 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">p95 / p99</p>
          <p className="text-xl font-bold text-gray-100 mt-1">
            {slo.p95Ms}ms <span className="text-gray-500 text-sm">/ {slo.p99Ms}</span>
          </p>
          <p className="text-xs text-gray-500">Gateway path</p>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-4 hover:border-gray-700/90 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">MTTA</p>
          <p className="text-xl font-bold text-gray-100 mt-1">{mvpContext.mttaMinutes}m</p>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-4 hover:border-gray-700/90 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">MTTR</p>
          <p className="text-xl font-bold text-gray-100 mt-1">{mvpContext.mttrMinutes}m</p>
        </div>
        <div className="bg-[#161B22] border border-red-900/45 rounded-xl p-4 ring-1 ring-red-500/10 hover:border-red-900/60 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Open incidents</p>
          <p className="text-xl font-bold text-gray-100 mt-1">{mvpContext.openIncidents}</p>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-4 hover:border-gray-700/90 transition-colors">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Containers</p>
          <p className="text-xl font-bold text-gray-100 mt-1">{mvpContext.containersScanned}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-[#161B22] border border-red-900/50 rounded-xl p-5 flex items-center gap-4 shadow-sm shadow-black/10">
          <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Active issues</p>
            <p className="text-2xl font-bold text-gray-100">{issues.length}</p>
            <p className="text-xs text-gray-500 mt-1">{criticalCount} critical</p>
          </div>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-5 flex items-center gap-4 hover:border-gray-700/80 transition-colors">
          <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
            <Server className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">Containers scanned</p>
            <p className="text-2xl font-bold text-gray-100">{mvpContext.containersScanned}</p>
          </div>
        </div>
        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-5 flex items-center gap-4 hover:border-gray-700/80 transition-colors">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-lg">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-400">System health</p>
            <p className="text-2xl font-bold text-amber-200">{mvpContext.systemHealthLabel}</p>
          </div>
        </div>
      </div>

      {primary && (
        <button
          type="button"
          onClick={() => onSelectIssue(primary.id)}
          className="w-full text-left bg-blue-500/10 border border-blue-500/25 hover:border-blue-500/45 rounded-xl p-5 flex items-start gap-4 transition-all group shadow-sm shadow-blue-950/20 hover:shadow-md hover:shadow-blue-950/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
        >
          <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
            <Target className="w-6 h-6" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-1">
              Primary investigation
            </p>
            <p className="text-lg font-semibold text-gray-100">{primary.id} · {primary.service}</p>
            <p className="text-sm text-gray-400 mt-1 line-clamp-2">{primary.rootCause}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-blue-400 shrink-0 mt-1 group-hover:translate-x-0.5 transition-transform" />
        </button>
      )}

      {/* AI System Brief & Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-[#161B22] border border-gray-800/90 rounded-xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-6 opacity-5 pointer-events-none">
            <Brain className="w-48 h-48 text-blue-500" />
          </div>
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Brain className="w-5 h-5 text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-200">AI System Brief</h3>
          </div>
          <p className="relative z-10 text-xs text-gray-500 font-mono mb-2">
            Window: {mvpContext.analysisWindowLabel}
          </p>
          <p className="text-gray-300 leading-relaxed mb-6 relative z-10 text-[15px]">
            The system is currently{' '}
            <span className="text-red-400 font-semibold">{mvpContext.systemHealthLabel.toLowerCase()}</span>. The
            primary bottleneck is the{' '}
            <code className="text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm">auth-service</code>, tied to{' '}
            <code className="text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm">postgres-db</code>{' '}
            instability (connection refused and restart loop). Error rate is{' '}
            <span className="text-red-300 font-medium">{slo.errorRatePct}%</span> with gateway p95 at{' '}
            <span className="text-amber-200 font-medium">{slo.p95Ms}ms</span> (
            <span className="text-red-400">+{slo.avgLatencyDeltaPct}%</span> vs baseline). API Gateway latency is up
            roughly <span className="text-amber-200 font-medium">{slo.gatewayLatencyIncreasePct}%</span>. Dataflow
            shows <span className="text-red-300">{slo.anomalousFlowsCritical}</span> critical anomalous paths,
            including <code className="text-blue-400 bg-blue-500/10 px-1.5 py-0.5 rounded text-sm">payment-worker</code>{' '}
            timeouts.
          </p>
          <div className="flex gap-4 relative z-10 flex-wrap">
            <div className="bg-[#0D1117] border border-gray-800 rounded-lg p-4 flex-1 min-w-[140px]">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <Gauge className="w-4 h-4 text-orange-400" /> p95 latency
              </div>
              <div className="text-2xl font-bold text-gray-100">
                {slo.p95Ms}ms{' '}
                <span className="text-sm text-red-400 font-normal ml-2">+{slo.avgLatencyDeltaPct}%</span>
              </div>
            </div>
            <div className="bg-[#0D1117] border border-gray-800 rounded-lg p-4 flex-1 min-w-[140px]">
              <div className="flex items-center gap-2 text-sm text-gray-400 mb-2">
                <GitMerge className="w-4 h-4 text-purple-400" /> Anomalous flows
              </div>
              <div className="text-2xl font-bold text-gray-100">
                {slo.anomalousFlowsCritical}{' '}
                <span className="text-sm text-red-400 font-normal ml-2 bg-red-400/10 px-2 py-0.5 rounded">
                  Critical
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800/90 rounded-xl p-6 flex flex-col min-h-[220px]">
          <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">Performance trend</h3>
          <p className="text-xs text-gray-600 mb-4">Gateway p95 (mock buckets)</p>
          <div className="flex gap-1.5 sm:gap-2 h-32 items-end" role="img" aria-label="Bar chart of latency trend over time">
            {[40, 35, 50, 45, 80, 120, 95].map((h, i) => {
              const pct = Math.round((h / 120) * 100);
              return (
                <div key={i} className="flex-1 min-w-0 h-full flex flex-col justify-end group">
                  <div
                    className="w-full bg-blue-500/25 rounded-t-md hover:bg-blue-500/45 transition-colors relative min-h-[8px]"
                    style={{ height: `${pct}%` }}
                  >
                    <span className="sr-only">{h} milliseconds</span>
                    <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap bg-gray-900 border border-gray-700 text-xs text-gray-200 px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity pointer-events-none z-20 shadow-lg">
                      {h}ms
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex justify-between mt-4 pt-2 border-t border-gray-800/80 text-xs text-gray-500 font-mono">
            <span>6h ago</span>
            <span>Now</span>
          </div>
        </div>
      </div>

      {/* Issues List */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-200">Detected Root Causes</h3>
        </div>
        
        <ul className="space-y-3 list-none p-0 m-0">
          {issues.map((issue) => (
            <li key={issue.id}>
            <button
              type="button"
              onClick={() => onSelectIssue(issue.id)}
              className="group w-full text-left bg-[#161B22] border border-gray-800/90 hover:border-gray-600 rounded-xl p-6 cursor-pointer transition-all hover:shadow-lg hover:shadow-black/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/45 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D1117]"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-2.5 rounded-lg mt-1 ${
                    issue.status === 'critical' ? 'bg-red-500/10 text-red-400' : 'bg-yellow-500/10 text-yellow-400'
                  }`}>
                    {issue.status === 'critical' ? <ShieldAlert className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h4 className="text-lg font-semibold text-gray-100">{issue.service}</h4>
                      <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded border ${
                        issue.status === 'critical' 
                          ? 'bg-red-500/10 text-red-400 border-red-500/20' 
                          : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                      }`}>
                        {issue.status}
                      </span>
                    </div>
                    
                    <div className="space-y-3 mt-4">
                      <div>
                        <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Root Cause</span>
                        <p className="text-gray-200 font-medium mt-0.5 flex items-start gap-2">
                          <CornerDownRight className="w-4 h-4 text-blue-400/90 shrink-0 mt-0.5" aria-hidden />
                          <span>{issue.rootCause}</span>
                        </p>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Impact</span>
                          <p className="text-gray-300 mt-0.5 flex items-start gap-2">
                            <CornerDownRight className="w-4 h-4 text-blue-400/90 shrink-0 mt-0.5" aria-hidden />
                            <span>{issue.impact}</span>
                          </p>
                        </div>
                        <div>
                          <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">Confidence</span>
                          <div className="flex items-center gap-2 mt-0.5">
                            <CornerDownRight className="w-4 h-4 text-blue-400/90 shrink-0" aria-hidden />
                            <span className={`font-mono ${issue.confidence > 90 ? 'text-green-400' : 'text-yellow-400'}`}>
                              {issue.confidence}%
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col items-end justify-between h-full">
                  <span className="text-xs font-mono text-gray-500">{issue.id}</span>
                  <div className="mt-8 flex items-center gap-1 text-sm font-medium text-blue-400 group-hover:text-blue-300 transition-colors">
                    View details <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden />
                  </div>
                </div>
              </div>
            </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
