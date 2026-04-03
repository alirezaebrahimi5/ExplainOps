import React, { useState, useMemo } from 'react';
import { Issue, mockLogs, mvpContext } from '../data/mockData';
import {
  ArrowLeft,
  Activity,
  Database,
  Server,
  Cpu,
  FileWarning,
  ArrowRight,
  Lightbulb,
  BrainCircuit,
  Terminal,
  Loader2,
  Clock,
  Network,
  GitMerge,
  Users,
  CheckSquare,
  Square,
} from 'lucide-react';

interface IssueDetailProps {
  issue: Issue;
  onBack: () => void;
  onViewLogs: (service: string, query?: string) => void;
  onOpenGraph?: (nodeId: string) => void;
  onOpenDataflow?: (traceId: string) => void;
}

export default function IssueDetail({
  issue,
  onBack,
  onViewLogs,
  onOpenGraph,
  onOpenDataflow,
}: IssueDetailProps) {
  const [isExplaining, setIsExplaining] = useState(false);
  const [showDetailedExplanation, setShowDetailedExplanation] = useState(false);
  const [playbookDone, setPlaybookDone] = useState<Set<string>>(new Set());

  const logExcerpts = useMemo(() => {
    if (!issue.logExcerptIds?.length) return [];
    return mockLogs.filter((l) => issue.logExcerptIds!.includes(l.id));
  }, [issue.logExcerptIds]);

  const confidenceLabel =
    issue.confidenceLevel ??
    (issue.confidence >= 90 ? 'high' : issue.confidence >= 75 ? 'medium' : 'low');

  const handleExplainMore = () => {
    setIsExplaining(true);
    setTimeout(() => {
      setIsExplaining(false);
      setShowDetailedExplanation(true);
    }, 1500);
  };

  const togglePlaybook = (id: string) => {
    setPlaybookDone((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const getIconForService = (service: string) => {
    if (service.includes('db') || service.includes('postgres')) return <Database className="w-5 h-5" />;
    if (service.includes('api') || service.includes('gateway')) return <Activity className="w-5 h-5" />;
    if (service.includes('worker')) return <Cpu className="w-5 h-5" />;
    return <Server className="w-5 h-5" />;
  };

  const timelineDot = (type: string) => {
    const map: Record<string, string> = {
      deploy: 'bg-blue-500',
      threshold: 'bg-amber-500',
      spike: 'bg-red-500',
      recovery: 'bg-green-500',
    };
    return map[type] ?? 'bg-gray-500';
  };

  const logsQuery = issue.deepLinks?.logsQuery ?? '';
  const graphNode = issue.deepLinks?.graphFocusNode ?? issue.service;
  const dataflowTrace = issue.deepLinks?.dataflowTraceId ?? 'TRC-9041';

  return (
    <div className="space-y-6 animate-in slide-in-from-right-4 duration-300">
      <button
        onClick={onBack}
        className="flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Overview
      </button>

      <div className="flex flex-col gap-4 pb-6 border-b border-gray-800">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2 flex-wrap">
              <h2 className="text-2xl font-bold text-gray-100">ISSUE: {issue.service} Failure</h2>
              <span
                className={`px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded border ${
                  issue.status === 'critical'
                    ? 'bg-red-500/10 text-red-400 border-red-500/20'
                    : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20'
                }`}
              >
                {issue.status}
              </span>
            </div>
            <p className="text-gray-400 font-mono text-sm">
              {issue.id} • Detected {issue.detectedLabel ?? 'recently'}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-sm text-gray-500">Confidence</span>
            <span
              className={`text-2xl font-mono font-bold ${
                issue.confidence > 90 ? 'text-green-400' : 'text-yellow-400'
              }`}
            >
              {issue.confidence}%
            </span>
            <span className="text-xs uppercase tracking-wider text-gray-500">{confidenceLabel}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 text-xs text-gray-500 font-mono bg-[#161B22] border border-gray-800 rounded-lg px-4 py-2">
          <span>
            Last analyzed: <span className="text-gray-300">{mvpContext.lastAnalyzedLabel}</span>
          </span>
          <span className="text-gray-700">|</span>
          <span>
            Window: <span className="text-gray-400">{mvpContext.analysisWindowLabel}</span>
          </span>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-5">
          <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Summary</h3>
          <p className="text-gray-200 font-medium mb-2">{issue.impact}</p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Primary finding: <span className="text-red-300">{issue.rootCause}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {issue.hypotheses && issue.hypotheses.length > 0 && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" /> Ranked hypotheses
              </h3>
              <ul className="space-y-4">
                {issue.hypotheses.map((h, idx) => (
                  <li
                    key={idx}
                    className="border border-gray-800 rounded-lg p-4 bg-[#0D1117]/50"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-gray-200 font-medium">{h.title}</span>
                      <span className="text-sm font-mono text-blue-400">{h.likelihood}%</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed">{h.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {issue.timeline && issue.timeline.length > 0 && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4" /> Correlation timeline
              </h3>
              <ul className="space-y-3">
                {issue.timeline.map((ev, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <span
                      className={`mt-1.5 w-2 h-2 rounded-full shrink-0 ${timelineDot(ev.type)}`}
                    />
                    <div>
                      <span className="text-xs font-mono text-gray-500">{ev.at}</span>
                      <p className="text-sm text-gray-300">{ev.label}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-6">
            <h3 className="text-sm font-bold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <FileWarning className="w-4 h-4" /> Root cause
            </h3>
            <p className="text-xl font-medium text-red-100">{issue.rootCause}</p>
          </div>

          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Failure chain
            </h3>
            <div className="flex items-center flex-wrap gap-3">
              {issue.failureChain.map((node, idx) => {
                const isFailingNode = node === issue.service;
                const isLastNode = idx === issue.failureChain.length - 1;
                return (
                  <React.Fragment key={idx}>
                    <div
                      className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border ${
                        isFailingNode
                          ? 'bg-red-500/10 border-red-500/30 text-red-400 shadow-[0_0_15px_rgba(239,68,68,0.15)]'
                          : 'bg-gray-800/50 border-gray-700 text-gray-300'
                      }`}
                    >
                      {getIconForService(node)}
                      {node}
                      {isFailingNode && <span className="ml-1">❌</span>}
                    </div>
                    {!isLastNode && (
                      <ArrowRight
                        className={`w-5 h-5 ${isFailingNode ? 'text-red-400' : 'text-gray-600'}`}
                      />
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 relative overflow-hidden">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                <BrainCircuit className="w-4 h-4" /> Explanation
              </h3>
              {!showDetailedExplanation && (
                <button
                  onClick={handleExplainMore}
                  disabled={isExplaining}
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 bg-blue-500/10 hover:bg-blue-500/20 px-3 py-1.5 rounded-md transition-colors flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isExplaining ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <BrainCircuit className="w-3.5 h-3.5" />
                  )}
                  {isExplaining ? 'Analyzing...' : 'Explain more'}
                </button>
              )}
            </div>

            {showDetailedExplanation ? (
              <div className="animate-in fade-in slide-in-from-top-2 duration-500">
                <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg text-blue-100 leading-relaxed text-sm">
                  {issue.detailedExplanation}
                </div>
              </div>
            ) : (
              <ul className="space-y-3">
                {issue.explanation.map((exp, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-gray-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                    <span className="leading-relaxed">{exp}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Terminal className="w-4 h-4" /> Evidence
            </h3>
            <ul className="space-y-3 mb-4">
              {issue.evidence.map((ev, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-600 shrink-0" />
                  <span className="font-mono text-xs text-gray-400 bg-gray-900/50 px-2 py-1 rounded border border-gray-800 leading-relaxed break-words w-full">
                    {ev}
                  </span>
                </li>
              ))}
            </ul>
            {logExcerpts.length > 0 && (
              <div className="mb-4">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                  Log excerpts
                </h4>
                <div className="space-y-2 rounded-lg border border-gray-800 overflow-hidden">
                  {logExcerpts.map((log) => (
                    <div
                      key={log.id}
                      className="text-xs font-mono bg-[#0D1117] px-3 py-2 border-b border-gray-800 last:border-0"
                    >
                      <span className="text-gray-500">{log.timestamp}</span>{' '}
                      <span className="text-blue-400">{log.container_name}</span>{' '}
                      <span
                        className={
                          log.level === 'error' || log.level === 'fatal'
                            ? 'text-red-400'
                            : 'text-gray-300'
                        }
                      >
                        {log.log}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onViewLogs(issue.service, logsQuery || undefined)}
                className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
              >
                <Terminal className="w-4 h-4" /> Open in logs
              </button>
              {onOpenGraph && (
                <button
                  onClick={() => onOpenGraph(graphNode)}
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <Network className="w-4 h-4" /> System graph
                </button>
              )}
              {onOpenDataflow && (
                <button
                  onClick={() => onOpenDataflow(dataflowTrace)}
                  className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 text-sm font-medium rounded-lg transition-colors flex items-center gap-2"
                >
                  <GitMerge className="w-4 h-4" /> Dataflow
                </button>
              )}
            </div>
          </div>

          {issue.blastRadius && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" /> Blast radius
              </h3>
              <p className="text-sm text-gray-300 mb-2">
                <span className="text-gray-500">Services: </span>
                {issue.blastRadius.affectedServices}
              </p>
              <p className="text-sm text-gray-300">
                <span className="text-gray-500">Users: </span>
                {issue.blastRadius.userImpact}
              </p>
            </div>
          )}

          {issue.playbookSteps && issue.playbookSteps.length > 0 && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">
                Playbook
              </h3>
              <ul className="space-y-3">
                {issue.playbookSteps.map((step) => {
                  const done = playbookDone.has(step.id);
                  return (
                    <li key={step.id}>
                      <button
                        type="button"
                        onClick={() => togglePlaybook(step.id)}
                        className="w-full flex items-start gap-3 text-left text-sm text-gray-300 hover:text-white transition-colors"
                      >
                        {done ? (
                          <CheckSquare className="w-5 h-5 text-green-400 shrink-0 mt-0.5" />
                        ) : (
                          <Square className="w-5 h-5 text-gray-600 shrink-0 mt-0.5" />
                        )}
                        <span className={done ? 'line-through text-gray-500' : ''}>{step.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-6">
            <h3 className="text-sm font-bold text-green-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> Suggested fix
            </h3>
            <ul className="space-y-3">
              {issue.suggestedFix.map((fix, idx) => (
                <li key={idx} className="flex items-start gap-3 text-green-100/90">
                  <span className="mt-1 text-green-400">✓</span>
                  <span className="leading-relaxed">{fix}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3">Impact</h3>
            <p className="text-lg font-medium text-gray-200">{issue.impact}</p>
          </div>

          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Rule matched</h3>
            <p className="text-sm text-blue-400 font-mono">{issue.ruleMatched}</p>
          </div>

          <button
            onClick={() => onViewLogs(issue.service, logsQuery || undefined)}
            className="w-full py-2 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/30 text-blue-300 text-sm font-medium rounded-lg transition-colors flex items-center justify-center gap-2"
          >
            <Terminal className="w-4 h-4" /> View raw logs
          </button>
        </div>
      </div>
    </div>
  );
}
