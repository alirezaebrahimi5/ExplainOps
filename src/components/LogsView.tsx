import React, { useState, useEffect } from 'react';
import { mockLogs } from '../data/mockData';
import { Terminal, Filter, Search, AlertCircle, Clock } from 'lucide-react';

interface LogsViewProps {
  initialFilterService?: string | null;
  initialSearchQuery?: string;
  contextSubtitle?: string;
}

export default function LogsView({
  initialFilterService,
  initialSearchQuery,
  contextSubtitle,
}: LogsViewProps) {
  const [filterService, setFilterService] = useState<string>(initialFilterService || 'all');
  const [filterLevel, setFilterLevel] = useState<string>('all');
  const [timeFilter, setTimeFilter] = useState<string>('15m');
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery || '');

  useEffect(() => {
    setFilterService(initialFilterService || 'all');
    if (initialSearchQuery !== undefined) setSearchQuery(initialSearchQuery);
  }, [initialFilterService, initialSearchQuery]);

  const services = ['all', ...Array.from(new Set(mockLogs.map(l => l.container_name)))];
  const levels = ['all', 'info', 'warn', 'error', 'fatal'];
  const timeRanges = [
    { value: '15m', label: 'Last 15 minutes' },
    { value: '1h', label: 'Last 1 hour' },
    { value: '24h', label: 'Last 24 hours' },
    { value: '7d', label: 'Last 7 days' },
    { value: 'all', label: 'All time' }
  ];

  const filteredLogs = mockLogs.filter(log => {
    if (filterService !== 'all' && log.container_name !== filterService) return false;
    if (filterLevel !== 'all' && log.level !== filterLevel) return false;
    if (searchQuery && !log.log.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    // Time filter is mocked here, in a real app we'd parse log.timestamp and compare
    return true;
  });

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'info': return 'text-blue-400';
      case 'warn': return 'text-yellow-400';
      case 'error': return 'text-red-400';
      case 'fatal': return 'text-red-500 font-bold bg-red-500/10 px-1 rounded';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Aggregated Logs</h2>
        <p className="text-gray-400">Filtered and grouped logs from all monitored containers.</p>
        {contextSubtitle && (
          <p className="text-xs text-blue-400/90 font-mono mt-2 bg-blue-500/10 border border-blue-500/20 rounded-lg px-3 py-2 inline-block">
            {contextSubtitle}
          </p>
        )}
      </div>

      <div className="flex-1 bg-[#161B22] border border-gray-800 rounded-xl flex flex-col overflow-hidden">
        
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-800 flex flex-wrap items-center gap-4 bg-[#0D1117]/50">
          <div className="flex items-center gap-2 bg-[#0D1117] border border-gray-700 rounded-lg px-3 py-2 min-w-0 flex-1 max-w-md focus-within:border-blue-500/80 focus-within:ring-1 focus-within:ring-blue-500/30 transition-colors">
            <Search className="w-4 h-4 text-gray-500 shrink-0" aria-hidden />
            <input
              type="search"
              placeholder="Search logs…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none outline-none text-sm text-gray-200 placeholder-gray-600 min-w-0 flex-1"
              aria-label="Search logs"
            />
          </div>

          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-500" />
            <select 
              value={filterService}
              onChange={(e) => setFilterService(e.target.value)}
              className="bg-[#0D1117] border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-blue-500"
            >
              {services.map(s => (
                <option key={s} value={s}>{s === 'all' ? 'All Services' : s}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <select 
              value={filterLevel}
              onChange={(e) => setFilterLevel(e.target.value)}
              className="bg-[#0D1117] border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-blue-500"
            >
              {levels.map(l => (
                <option key={l} value={l}>{l === 'all' ? 'All Levels' : l.toUpperCase()}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-gray-500" />
            <select 
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="bg-[#0D1117] border border-gray-700 text-gray-300 text-sm rounded-lg px-3 py-1.5 outline-none focus:border-blue-500"
            >
              {timeRanges.map(t => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
          
          <div className="ml-auto text-xs text-gray-500 font-mono">
            Showing {filteredLogs.length} events
          </div>
        </div>

        {/* Log Viewer */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-sm">
          {filteredLogs.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-600">
              <Terminal className="w-12 h-12 mb-3 opacity-20" />
              <p>No logs match the current filters.</p>
            </div>
          ) : (
            <div className="space-y-1">
              {filteredLogs.map((log) => (
                <div key={log.id} className="flex items-start gap-4 hover:bg-gray-800/50 px-2 py-1 rounded transition-colors group">
                  <span className="text-gray-500 shrink-0 w-48">{log.timestamp}</span>
                  <span className={`shrink-0 w-12 uppercase text-xs mt-0.5 ${getLevelColor(log.level)}`}>
                    {log.level}
                  </span>
                  <span className="text-blue-400 shrink-0 w-36 truncate" title={log.container_name}>
                    [{log.container_name}]
                  </span>
                  <span className="text-gray-300 break-all">
                    {log.log}
                  </span>
                  {log.request_id && (
                    <span className="ml-auto text-gray-600 text-xs shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                      {log.request_id}
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
