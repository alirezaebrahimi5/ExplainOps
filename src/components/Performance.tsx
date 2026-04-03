import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Gauge, Clock, Zap, AlertTriangle, Server, Database, Globe } from 'lucide-react';
import { mvpContext } from '../data/mockData';

interface Span {
  id: string;
  service: string;
  operation: string;
  type: 'client' | 'gateway' | 'service' | 'database';
  startTime: number; // in ms
  duration: number; // in ms
  isBottleneck?: boolean;
}

interface PerfTrace {
  id: string;
  endpoint: string;
  timestamp: string;
  totalDuration: number;
  spans: Span[];
  insight: string;
  fix: string;
}

const mockPerfTraces: PerfTrace[] = [
  {
    id: 'PTRC-8822',
    endpoint: 'GET /api/v1/users/me',
    timestamp: '6 mins ago',
    totalDuration: 2850,
    insight:
      'Aligned with ISSUE-001: `auth-service` spends most of the request waiting on `postgres-db` while the database is restarting. Connection refused and pool exhaustion symptoms match gateway 5xx and the failure chain in Overview.',
    fix:
      'Stabilize `postgres-db` (see ISSUE-001 playbook), then align `auth-service` pool `max_connections` with Postgres `max_connections` and connection string timeouts.',
    spans: [
      { id: 'm1', service: 'Mobile App', operation: 'fetch_profile', type: 'client', startTime: 0, duration: 2850 },
      { id: 'm2', service: 'API Gateway', operation: 'route', type: 'gateway', startTime: 40, duration: 2790 },
      {
        id: 'm3',
        service: 'Auth Service',
        operation: 'validate_session',
        type: 'service',
        startTime: 120,
        duration: 2680,
        isBottleneck: true,
      },
      {
        id: 'm4',
        service: 'Postgres DB',
        operation: 'connect/query',
        type: 'database',
        startTime: 380,
        duration: 2380,
        isBottleneck: true,
      },
    ],
  },
  {
    id: 'PTRC-8821',
    endpoint: 'GET /api/v1/dashboard/stats',
    timestamp: '2 mins ago',
    totalDuration: 3250,
    insight: 'The `analytics-db` query is taking 2.8s, blocking the entire request. This is caused by a missing index on the `tenant_id` column in the `events` table, forcing a full table scan.',
    fix: 'CREATE INDEX idx_events_tenant ON events(tenant_id, created_at DESC);',
    spans: [
      { id: 's1', service: 'Web Client', operation: 'fetch()', type: 'client', startTime: 0, duration: 3250 },
      { id: 's2', service: 'API Gateway', operation: 'route_request', type: 'gateway', startTime: 50, duration: 3180 },
      { id: 's3', service: 'Dashboard API', operation: 'get_stats', type: 'service', startTime: 100, duration: 3100 },
      { id: 's4', service: 'Auth Service', operation: 'validate_token', type: 'service', startTime: 120, duration: 80 },
      { id: 's5', service: 'Analytics DB', operation: 'SELECT count(*) FROM events', type: 'database', startTime: 250, duration: 2850, isBottleneck: true },
    ]
  },
  {
    id: 'PTRC-8820',
    endpoint: 'POST /api/v1/images/process',
    timestamp: '15 mins ago',
    totalDuration: 4100,
    insight: 'The `image-worker` service is experiencing CPU throttling. It spent 3.5s processing a single 2MB image. The container CPU limit is currently set to 0.5 cores.',
    fix: 'Increase CPU limits in docker-compose.yml or Kubernetes deployment for `image-worker` to at least 2.0 cores.',
    spans: [
      { id: 's1', service: 'Mobile App', operation: 'upload_image', type: 'client', startTime: 0, duration: 4100 },
      { id: 's2', service: 'API Gateway', operation: 'route_request', type: 'gateway', startTime: 100, duration: 3950 },
      { id: 's3', service: 'Upload Service', operation: 'save_to_s3', type: 'service', startTime: 150, duration: 300 },
      { id: 's4', service: 'Image Worker', operation: 'resize_and_compress', type: 'service', startTime: 500, duration: 3500, isBottleneck: true },
    ]
  },
  {
    id: 'PTRC-8819',
    endpoint: 'GET /api/v1/feed',
    timestamp: '1 hour ago',
    totalDuration: 1850,
    insight: 'Sequential API calls detected in `feed-service`. It is fetching user profiles one by one instead of batching them, causing an N+1 query problem.',
    fix: 'Refactor `feed-service` to use a DataLoader or batch endpoint: GET /api/v1/users?ids=1,2,3',
    spans: [
      { id: 's1', service: 'Web Client', operation: 'load_feed', type: 'client', startTime: 0, duration: 1850 },
      { id: 's2', service: 'API Gateway', operation: 'route_request', type: 'gateway', startTime: 20, duration: 1800 },
      { id: 's3', service: 'Feed Service', operation: 'build_feed', type: 'service', startTime: 50, duration: 1750 },
      { id: 's4', service: 'Post DB', operation: 'fetch_posts', type: 'database', startTime: 80, duration: 120 },
      { id: 's5', service: 'User Service', operation: 'get_user(1)', type: 'service', startTime: 250, duration: 300, isBottleneck: true },
      { id: 's6', service: 'User Service', operation: 'get_user(2)', type: 'service', startTime: 580, duration: 310, isBottleneck: true },
      { id: 's7', service: 'User Service', operation: 'get_user(3)', type: 'service', startTime: 920, duration: 290, isBottleneck: true },
      { id: 's8', service: 'User Service', operation: 'get_user(4)', type: 'service', startTime: 1250, duration: 320, isBottleneck: true },
    ]
  }
];

export default function Performance() {
  const [selectedTrace, setSelectedTrace] = useState<PerfTrace>(mockPerfTraces[0]);

  const getServiceColor = (type: string, isBottleneck?: boolean) => {
    if (isBottleneck) return 'bg-red-500';
    switch (type) {
      case 'client': return 'bg-blue-400';
      case 'gateway': return 'bg-purple-400';
      case 'service': return 'bg-green-400';
      case 'database': return 'bg-yellow-400';
      default: return 'bg-gray-400';
    }
  };

  const getServiceIcon = (type: string) => {
    switch (type) {
      case 'client': return <Globe className="w-4 h-4" />;
      case 'gateway': return <Zap className="w-4 h-4" />;
      case 'database': return <Database className="w-4 h-4" />;
      default: return <Server className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Performance Profiler</h2>
        <p className="text-gray-400">Identify bottlenecks, slow queries, and inefficient code paths using waterfall analysis.</p>
        <p className="text-xs text-gray-500 font-mono mt-2 bg-[#161B22] border border-gray-800 rounded-lg px-3 py-2 inline-block">
          Incident window: {mvpContext.analysisWindowLabel}
        </p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Slow Requests List */}
        <div className="w-80 flex flex-col bg-[#161B22] border border-gray-800 rounded-xl overflow-hidden shrink-0">
          <div className="p-4 border-b border-gray-800 bg-gray-800/20 flex items-center gap-2">
            <Gauge className="w-5 h-5 text-orange-400" />
            <h3 className="font-semibold text-gray-200">Slow Requests</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {mockPerfTraces.map(trace => (
              <button
                key={trace.id}
                onClick={() => setSelectedTrace(trace)}
                className={`w-full text-left p-3 rounded-lg transition-colors flex flex-col gap-2 ${
                  selectedTrace.id === trace.id ? 'bg-gray-800' : 'hover:bg-gray-800/50'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="font-mono text-xs text-gray-400">{trace.id}</span>
                  <span className="text-[10px] text-gray-500">{trace.timestamp}</span>
                </div>
                <p className="text-sm font-medium text-gray-200 truncate">{trace.endpoint}</p>
                <div className="flex items-center gap-1.5 text-xs font-mono text-orange-400 bg-orange-400/10 self-start px-2 py-0.5 rounded border border-orange-400/20">
                  <Clock className="w-3 h-3" />
                  {(trace.totalDuration / 1000).toFixed(2)}s
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Waterfall & Insights */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          
          {/* Waterfall Chart */}
          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 flex flex-col relative overflow-hidden min-h-0 flex-[2]">
            <div className="flex items-center justify-between mb-6 shrink-0">
              <div>
                <h3 className="text-xl font-bold text-gray-100">{selectedTrace.endpoint}</h3>
                <p className="text-sm text-gray-400 font-mono mt-1">Total Duration: {(selectedTrace.totalDuration / 1000).toFixed(2)}s</p>
              </div>
            </div>

            {/* Gantt / Waterfall Area */}
            <div className="flex-1 overflow-y-auto overflow-x-auto pr-4">
              <div className="relative min-h-full min-w-[500px] pb-8">
                {/* Time markers (background grid) */}
                <div className="absolute inset-0 flex justify-between pointer-events-none opacity-20">
                  {[0, 25, 50, 75, 100].map(percent => (
                    <div key={percent} className="h-full border-l border-gray-600 relative">
                      <span className="absolute -bottom-6 -translate-x-1/2 text-xs font-mono text-gray-400">
                        {((selectedTrace.totalDuration * percent) / 100 / 1000).toFixed(1)}s
                      </span>
                    </div>
                  ))}
                </div>

                {/* Spans */}
                <div className="relative z-10 pt-2 space-y-3">
                  {selectedTrace.spans.map((span, index) => {
                    const leftPercent = (span.startTime / selectedTrace.totalDuration) * 100;
                    const widthPercent = Math.max((span.duration / selectedTrace.totalDuration) * 100, 0.5); // min width for visibility
                    
                    return (
                      <div key={span.id} className="flex items-center group">
                        {/* Service Label */}
                        <div className="w-48 shrink-0 flex items-center gap-2 pr-4">
                          <div className={`p-1 rounded ${span.isBottleneck ? 'bg-red-500/20 text-red-400' : 'bg-gray-800 text-gray-400'}`}>
                            {getServiceIcon(span.type)}
                          </div>
                          <div className="min-w-0">
                            <p className={`text-xs font-medium truncate ${span.isBottleneck ? 'text-red-400' : 'text-gray-300'}`}>
                              {span.service}
                            </p>
                            <p className="text-[10px] text-gray-500 truncate font-mono">{span.operation}</p>
                          </div>
                        </div>

                        {/* Bar Area */}
                        <div className="flex-1 relative h-8 bg-gray-900/30 rounded border border-gray-800/50">
                          <motion.div 
                            initial={{ width: 0, opacity: 0 }}
                            animate={{ width: `${widthPercent}%`, opacity: 1 }}
                            transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
                            className={`absolute top-1 bottom-1 rounded-sm flex items-center px-2 overflow-hidden ${getServiceColor(span.type, span.isBottleneck)} ${span.isBottleneck ? 'shadow-[0_0_15px_rgba(239,68,68,0.5)]' : ''}`}
                            style={{ left: `${leftPercent}%` }}
                          >
                            {widthPercent > 10 && (
                              <span className="text-[10px] font-mono text-black/70 font-bold whitespace-nowrap">
                                {span.duration}ms
                              </span>
                            )}
                          </motion.div>
                          
                          {/* Tooltip on hover */}
                          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-white/5 pointer-events-none flex items-center px-3">
                            <span className="text-xs text-gray-300 font-mono ml-auto">
                              Start: {span.startTime}ms | Duration: {span.duration}ms
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* AI Performance Insight */}
          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 flex flex-col min-h-0 max-h-[min(52vh,28rem)] flex-1 animate-in slide-in-from-bottom-4 overflow-hidden">
            <div className="flex items-center gap-3 mb-4 shrink-0">
              <div className="p-2 bg-orange-500/20 rounded-lg">
                <AlertTriangle className="w-5 h-5 text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-200">AI Performance Insight</h3>
            </div>
            
            <div className="space-y-4 flex-1 min-h-0 overflow-y-auto pr-1">
              <div className="bg-[#0D1117] border border-gray-800 rounded-lg p-4 sm:p-5 min-w-0">
                <h4 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-2">Root Cause Analysis</h4>
                <p className="text-gray-200 leading-relaxed break-words text-sm sm:text-base">
                  {selectedTrace.insight}
                </p>
              </div>

              <div className="bg-blue-900/10 border border-blue-500/20 rounded-lg p-4 sm:p-5 min-w-0">
                <h4 className="text-sm font-medium text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Zap className="w-4 h-4 shrink-0" />
                  Suggested Fix
                </h4>
                <pre className="bg-[#0D1117] border border-gray-800 rounded p-3 text-xs sm:text-sm font-mono text-green-400 mt-2 whitespace-pre-wrap break-words overflow-x-auto max-w-full">
                  {selectedTrace.fix}
                </pre>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
