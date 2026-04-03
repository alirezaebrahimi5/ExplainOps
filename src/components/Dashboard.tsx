import React from 'react';
import { Issue } from '../data/mockData';
import { AlertTriangle, Server, Database, Activity, Cpu, FileWarning, ArrowRight, ShieldAlert } from 'lucide-react';

interface DashboardProps {
  issues: Issue[];
}

export default function Dashboard({ issues }: DashboardProps) {
  if (issues.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-gray-500 bg-white rounded-xl border border-gray-200 shadow-sm p-8 text-center">
        <ShieldAlert className="w-16 h-16 mb-4 text-gray-300" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Issues Detected Yet</h3>
        <p className="max-w-md">Run the <code>dockerdebug analyze</code> command in the terminal to scan your containers for root causes.</p>
      </div>
    );
  }

  const getIconForService = (service: string) => {
    if (service.includes('db') || service.includes('postgres')) return <Database className="w-5 h-5" />;
    if (service.includes('api') || service.includes('gateway')) return <Activity className="w-5 h-5" />;
    if (service.includes('worker')) return <Cpu className="w-5 h-5" />;
    return <Server className="w-5 h-5" />;
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 rounded-xl border border-gray-200 overflow-hidden shadow-sm">
      <div className="px-6 py-4 bg-white border-b border-gray-200 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-500" />
          Detected Root Causes
        </h2>
        <span className="px-2.5 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-full">
          {issues.length} Issues Found
        </span>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {issues.map((issue) => (
          <div key={issue.id} className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            {/* Header */}
            <div className="px-5 py-4 border-b border-gray-100 bg-gray-50/50 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-100 text-red-600 rounded-md">
                  {getIconForService(issue.service)}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{issue.service}</h3>
                  <p className="text-sm text-gray-500 font-mono mt-0.5">{issue.id}</p>
                </div>
              </div>
              <div className="px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded border border-blue-100">
                {issue.ruleMatched}
              </div>
            </div>

            {/* Body */}
            <div className="p-5 space-y-5">
              {/* Root Cause */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <FileWarning className="w-3.5 h-3.5" /> Root Cause
                </h4>
                <div className="p-3 bg-red-50 border border-red-100 rounded-md text-red-800 font-medium">
                  {issue.rootCause}
                </div>
              </div>

              {/* Failure Chain */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Activity className="w-3.5 h-3.5" /> Failure Chain
                </h4>
                <div className="flex items-center flex-wrap gap-2">
                  {issue.failureChain.map((node, idx) => (
                    <React.Fragment key={idx}>
                      <div className={`px-3 py-1.5 rounded-md text-sm font-medium border ${
                        node === issue.service 
                          ? 'bg-red-50 border-red-200 text-red-700' 
                          : 'bg-gray-50 border-gray-200 text-gray-700'
                      }`}>
                        {node}
                      </div>
                      {idx < issue.failureChain.length - 1 && (
                        <ArrowRight className="w-4 h-4 text-gray-400" />
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Evidence */}
              <div>
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5" /> Evidence
                </h4>
                <ul className="space-y-2">
                  {issue.evidence.map((ev, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-600">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gray-400 shrink-0" />
                      <span className="font-mono text-xs bg-gray-100 px-1.5 py-0.5 rounded text-gray-700">{ev}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
