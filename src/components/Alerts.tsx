import React, { useState } from 'react';
import { Bell, ShieldAlert, AlertTriangle, CheckCircle2, X, ChevronRight } from 'lucide-react';
import { mockIncidents, mvpContext } from '../data/mockData';

interface AlertsProps {
  onOpenIssue?: (issueId: string) => void;
}

const stateStyles: Record<string, string> = {
  firing: 'text-red-400 bg-red-500/10 border-red-500/20',
  acknowledged: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
  investigating: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  mitigated: 'text-green-400 bg-green-500/10 border-green-500/20',
};

export default function Alerts({ onOpenIssue }: AlertsProps) {
  const [isCreating, setIsCreating] = useState(false);

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Alerts & Notifications</h2>
        <p className="text-gray-400">Manage your alerting rules and view recent notifications.</p>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold text-gray-200 mb-3">Active incidents</h3>
        <div className="space-y-2">
          {mockIncidents.map((inc) => (
            <button
              key={inc.id}
              type="button"
              onClick={() => onOpenIssue?.(inc.issueId)}
              className="w-full text-left bg-[#161B22] border border-gray-800 hover:border-gray-600 rounded-xl p-4 flex items-start gap-4 transition-colors"
            >
              <div className="p-2 bg-gray-800 rounded-lg shrink-0">
                <Bell className="w-5 h-5 text-gray-400" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-gray-500">{inc.id}</span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${stateStyles[inc.state]}`}
                  >
                    {inc.state}
                  </span>
                  {inc.issueId === mvpContext.primaryIssueId && (
                    <span className="text-[10px] font-mono text-blue-400">primary</span>
                  )}
                </div>
                <p className="text-sm font-medium text-gray-200">{inc.title}</p>
                <p className="text-xs text-gray-500 mt-1 font-mono">Updated {inc.updatedAt}</p>
              </div>
              {onOpenIssue && (
                <ChevronRight className="w-5 h-5 text-gray-500 shrink-0 mt-1" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Alert Rules */}
        <div className="lg:col-span-2 space-y-4">
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Active Alert Rules</h3>
          
          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-red-500/10 text-red-400 rounded-lg mt-1">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-200 font-medium">Critical Root Cause Detected</h4>
                <p className="text-sm text-gray-500 mt-1">Triggers when the engine detects an issue with &gt;90% confidence.</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs font-mono bg-gray-800 text-gray-300 px-2 py-1 rounded">Slack: #devops-alerts</span>
                  <span className="text-xs font-mono bg-gray-800 text-gray-300 px-2 py-1 rounded">Email: oncall@company.com</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
              </div>
            </div>
          </div>

          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-5 flex items-center justify-between">
            <div className="flex items-start gap-4">
              <div className="p-2 bg-yellow-500/10 text-yellow-400 rounded-lg mt-1">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-gray-200 font-medium">Crash Loop Warning</h4>
                <p className="text-sm text-gray-500 mt-1">Triggers when any container restarts &gt;5 times in 5 minutes.</p>
                <div className="flex items-center gap-2 mt-3">
                  <span className="text-xs font-mono bg-gray-800 text-gray-300 px-2 py-1 rounded">Slack: #devops-warnings</span>
                </div>
              </div>
            </div>
            <div className="flex items-center">
              <div className="w-10 h-5 bg-blue-600 rounded-full relative cursor-pointer">
                <div className="w-4 h-4 bg-white rounded-full absolute right-0.5 top-0.5 shadow-sm" />
              </div>
            </div>
          </div>
          
          <button 
            onClick={() => setIsCreating(true)}
            className="w-full py-3 border border-dashed border-gray-700 hover:border-gray-500 rounded-xl text-gray-400 hover:text-gray-300 transition-colors text-sm font-medium"
          >
            + Create New Alert Rule
          </button>
        </div>

        {/* Recent Notifications */}
        <div>
          <h3 className="text-lg font-semibold text-gray-200 mb-4">Recent Notifications</h3>
          <div className="bg-[#161B22] border border-gray-800 rounded-xl overflow-hidden">
            <div className="p-4 border-b border-gray-800/50 flex items-start gap-3 bg-gray-800/20">
              <ShieldAlert className="w-4 h-4 text-red-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-gray-300">
                  <span className="font-mono text-xs text-red-400">ISSUE-001</span> — Critical root cause →{' '}
                  <span className="font-mono text-xs text-blue-400">#devops-alerts</span>
                </p>
                <p className="text-xs text-gray-500 mt-1">2 mins ago</p>
              </div>
            </div>
            <div className="p-4 border-b border-gray-800/50 flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-gray-300">Resolved: search-api OOM</p>
                <p className="text-xs text-gray-500 mt-1">1 hour ago</p>
              </div>
            </div>
            <div className="p-4 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-sm text-gray-300">Sent to <span className="font-mono text-xs text-blue-400">#devops-warnings</span></p>
                <p className="text-xs text-gray-500 mt-1">3 hours ago</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Create Alert Modal */}
      {isCreating && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-[#161B22] border border-gray-800 rounded-xl max-w-md w-full p-6 animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-200">Create New Alert Rule</h3>
              <button onClick={() => setIsCreating(false)} className="text-gray-500 hover:text-gray-300">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Rule Name</label>
                <input 
                  type="text" 
                  placeholder="e.g., High Latency Warning"
                  className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Trigger Condition</label>
                <select className="w-full bg-[#0D1117] border border-gray-700 rounded-lg px-4 py-2 text-gray-300 text-sm focus:border-blue-500 outline-none">
                  <option>Root Cause Confidence &gt; 80%</option>
                  <option>Container Restart Count &gt; 3</option>
                  <option>Specific Log Pattern Matched</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-1.5">Notification Channels</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" className="rounded border-gray-700 bg-[#0D1117]" /> Slack
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" className="rounded border-gray-700 bg-[#0D1117]" /> Email
                  </label>
                  <label className="flex items-center gap-2 text-sm text-gray-300">
                    <input type="checkbox" className="rounded border-gray-700 bg-[#0D1117]" /> PagerDuty
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <button 
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 text-sm font-medium text-gray-400 hover:text-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsCreating(false)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
              >
                Create Rule
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
