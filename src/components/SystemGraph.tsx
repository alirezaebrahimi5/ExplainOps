import React, { useState, useEffect } from 'react';
import { Database, Server, Activity, Cpu, X } from 'lucide-react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

type NodeInfo = {
  id: string;
  name: string;
  status: 'healthy' | 'warning' | 'critical';
  type: 'gateway' | 'service' | 'database' | 'worker';
  details: string;
  /** One-line summary when status is warning or critical */
  statusSummary?: string;
  metrics: {
    cpu: string;
    memory: string;
    latency: string;
  };
};

const nodesData: Record<string, NodeInfo> = {
  'api-gateway': {
    id: 'api-gateway',
    name: 'API Gateway',
    status: 'healthy',
    type: 'gateway',
    details: 'Routes incoming traffic to appropriate backend services.',
    metrics: { cpu: '12%', memory: '256MB', latency: '45ms' }
  },
  'auth-service': {
    id: 'auth-service',
    name: 'Auth Service',
    status: 'critical',
    type: 'service',
    details: 'Handles user authentication and JWT token generation. Currently experiencing high failure rate.',
    statusSummary: 'DB connection failures; high 5xx from dependent gateway routes.',
    metrics: { cpu: '85%', memory: '1.2GB', latency: '1200ms' }
  },
  'postgres-db': {
    id: 'postgres-db',
    name: 'PostgreSQL Database',
    status: 'critical',
    type: 'database',
    details: 'Primary relational database. Connection pool exhausted.',
    statusSummary: 'Restart loop and connection refused; pool maxed during recovery.',
    metrics: { cpu: '95%', memory: '8GB', latency: 'N/A' }
  },
  'search-api': {
    id: 'search-api',
    name: 'Search API',
    status: 'warning',
    type: 'service',
    details: 'Provides search functionality. Experiencing occasional OOM kills.',
    statusSummary: 'Memory near cgroup limit; intermittent OOM risk.',
    metrics: { cpu: '45%', memory: '1.9GB', latency: '250ms' }
  },
  'elasticsearch': {
    id: 'elasticsearch',
    name: 'ElasticSearch',
    status: 'healthy',
    type: 'database',
    details: 'Search index and document store.',
    metrics: { cpu: '30%', memory: '4GB', latency: '15ms' }
  },
  'payment-worker': {
    id: 'payment-worker',
    name: 'Payment Worker',
    status: 'critical',
    type: 'worker',
    details: 'Processes asynchronous payments. Failing to connect to Stripe API.',
    statusSummary: 'Crash loop / Stripe timeouts; payments not processing.',
    metrics: { cpu: '5%', memory: '128MB', latency: '5000ms' }
  }
};

const unhealthySummaries = Object.values(nodesData).filter(
  (n) => n.status === 'critical' || n.status === 'warning'
);

interface SystemGraphProps {
  focusNodeId?: string | null;
  onFocusApplied?: () => void;
}

export default function SystemGraph({ focusNodeId, onFocusApplied }: SystemGraphProps) {
  const [selectedNode, setSelectedNode] = useState<NodeInfo | null>(null);

  useEffect(() => {
    if (focusNodeId && nodesData[focusNodeId]) {
      setSelectedNode(nodesData[focusNodeId]);
      onFocusApplied?.();
    }
  }, [focusNodeId, onFocusApplied]);

  const handleNodeClick = (nodeId: string) => {
    setSelectedNode(nodesData[nodeId]);
  };

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500 relative">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">System Graph</h2>
        <p className="text-gray-400">Visual representation of service dependencies and current health. Scroll to zoom, drag to pan.</p>
      </div>

      <div className="flex-1 bg-[#161B22] border border-gray-800 rounded-xl relative overflow-hidden flex flex-col min-h-0">
        {unhealthySummaries.length > 0 && (
          <div className="shrink-0 z-30 border-b border-amber-500/20 bg-amber-500/5 px-4 py-3">
            <p className="text-xs font-semibold text-amber-200/90 uppercase tracking-wider mb-2">
              Health summary ({unhealthySummaries.length} service{unhealthySummaries.length === 1 ? '' : 's'})
            </p>
            <ul className="space-y-1.5 text-sm text-gray-300">
              {unhealthySummaries.map((n) => (
                <li key={n.id} className="flex gap-2 items-start min-w-0">
                  <span
                    className={`shrink-0 text-[10px] font-bold uppercase px-1.5 py-0.5 rounded border ${
                      n.status === 'critical'
                        ? 'text-red-400 border-red-500/30 bg-red-500/10'
                        : 'text-amber-400 border-amber-500/30 bg-amber-500/10'
                    }`}
                  >
                    {n.status}
                  </span>
                  <span className="font-mono text-blue-400 shrink-0">{n.id}</span>
                  <span className="text-gray-400 break-words min-w-0">
                    {n.statusSummary ?? n.details}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="flex flex-1 flex-row min-h-0 min-w-0">
        {/* Graph Container */}
        <div className="flex-1 relative cursor-grab active:cursor-grabbing min-h-0 min-w-0">
          <TransformWrapper
            initialScale={1}
            minScale={0.5}
            maxScale={3}
            centerOnInit={true}
          >
            <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }} contentStyle={{ width: '100%', height: '100%' }}>
              <div className="relative w-full h-full min-w-[800px] min-h-[600px] flex items-center justify-center">
                
                {/* Connection Lines (SVG) */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                  <defs>
                    <linearGradient id="grad-red" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#374151" />
                      <stop offset="100%" stopColor="#EF4444" />
                    </linearGradient>
                    <linearGradient id="grad-gray" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#374151" />
                      <stop offset="100%" stopColor="#374151" />
                    </linearGradient>
                  </defs>
                  
                  {/* Gateway to Auth */}
                  <path d="M 25% 50% L 50% 30%" stroke="url(#grad-red)" strokeWidth="3" fill="none" className="animate-pulse" />
                  {/* Auth to DB */}
                  <path d="M 50% 30% L 75% 30%" stroke="#EF4444" strokeWidth="3" fill="none" strokeDasharray="6,6" className="animate-[pulse_1s_ease-in-out_infinite]" />
                  
                  {/* Gateway to Search */}
                  <path d="M 25% 50% L 50% 70%" stroke="url(#grad-gray)" strokeWidth="3" fill="none" />
                  {/* Search to Elastic */}
                  <path d="M 50% 70% L 75% 70%" stroke="url(#grad-gray)" strokeWidth="3" fill="none" />
                  
                  {/* Worker to Stripe */}
                  <path d="M 50% 90% L 75% 90%" stroke="#EF4444" strokeWidth="3" fill="none" strokeDasharray="6,6" />
                </svg>

                {/* Nodes */}
                
                {/* API Gateway */}
                <div 
                  onClick={() => handleNodeClick('api-gateway')}
                  className="absolute left-[25%] top-[50%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <Activity className="w-8 h-8 text-gray-300" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-gray-300 bg-[#0D1117] px-2 py-1 rounded">api-gateway</span>
                </div>

                {/* Auth Service */}
                <div 
                  onClick={() => handleNodeClick('auth-service')}
                  className="absolute left-[50%] top-[30%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-red-900/20 border-2 border-red-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                    <Server className="w-8 h-8 text-red-400" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-red-400 bg-[#0D1117] px-2 py-1 rounded border border-red-500/20">auth-service</span>
                </div>

                {/* Postgres DB */}
                <div 
                  onClick={() => handleNodeClick('postgres-db')}
                  className="absolute left-[75%] top-[30%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-red-900/20 border-2 border-red-500 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                    <Database className="w-8 h-8 text-red-400" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-red-400 bg-[#0D1117] px-2 py-1 rounded border border-red-500/20">postgres-db</span>
                  <span className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">!</span>
                </div>

                {/* Search API */}
                <div 
                  onClick={() => handleNodeClick('search-api')}
                  className="absolute left-[50%] top-[70%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-yellow-900/20 border-2 border-yellow-500 rounded-2xl flex items-center justify-center">
                    <Server className="w-8 h-8 text-yellow-400" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-yellow-400 bg-[#0D1117] px-2 py-1 rounded border border-yellow-500/20">search-api</span>
                </div>

                {/* ElasticSearch */}
                <div 
                  onClick={() => handleNodeClick('elasticsearch')}
                  className="absolute left-[75%] top-[70%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-gray-800 border-2 border-gray-600 rounded-2xl flex items-center justify-center">
                    <Database className="w-8 h-8 text-gray-300" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-gray-300 bg-[#0D1117] px-2 py-1 rounded">elasticsearch</span>
                </div>

                {/* Payment Worker */}
                <div 
                  onClick={() => handleNodeClick('payment-worker')}
                  className="absolute left-[50%] top-[90%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center cursor-pointer hover:scale-110 transition-transform"
                >
                  <div className="w-16 h-16 bg-red-900/20 border-2 border-red-500 rounded-2xl flex items-center justify-center">
                    <Cpu className="w-8 h-8 text-red-400" />
                  </div>
                  <span className="mt-3 text-sm font-medium text-red-400 bg-[#0D1117] px-2 py-1 rounded border border-red-500/20">payment-worker</span>
                  <span className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">!</span>
                </div>

              </div>
            </TransformComponent>
          </TransformWrapper>
        </div>

        {/* Node Details Panel */}
        {selectedNode && (
          <div className="w-80 max-w-[min(100%,20rem)] border-l border-gray-800 bg-[#0D1117] p-6 flex flex-col animate-in slide-in-from-right-8 duration-300 z-20 shrink-0 overflow-y-auto min-h-0 self-stretch">
            <div className="flex items-center justify-between mb-6 gap-2">
              <h3 className="text-lg font-bold text-gray-100 truncate">{selectedNode.name}</h3>
              <button 
                onClick={() => setSelectedNode(null)}
                className="text-gray-500 hover:text-gray-300 shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Status</span>
                <div className="mt-1 flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${
                    selectedNode.status === 'healthy' ? 'bg-green-500' :
                    selectedNode.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <span className={`text-sm font-medium capitalize ${
                    selectedNode.status === 'healthy' ? 'text-green-400' :
                    selectedNode.status === 'warning' ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {selectedNode.status}
                  </span>
                </div>
              </div>

              {(selectedNode.status === 'critical' || selectedNode.status === 'warning') &&
                selectedNode.statusSummary && (
                  <div
                    className={`rounded-lg border p-3 text-sm leading-relaxed ${
                      selectedNode.status === 'critical'
                        ? 'bg-red-500/10 border-red-500/25 text-red-100'
                        : 'bg-amber-500/10 border-amber-500/25 text-amber-100'
                    }`}
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider opacity-80 block mb-1">
                      Summary
                    </span>
                    {selectedNode.statusSummary}
                  </div>
                )}

              <div>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Details</span>
                <p className="mt-1 text-sm text-gray-300 leading-relaxed">
                  {selectedNode.details}
                </p>
              </div>

              <div>
                <span className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Metrics</span>
                <div className="mt-2 space-y-3">
                  <div className="flex justify-between items-center bg-[#161B22] p-2 rounded border border-gray-800">
                    <span className="text-sm text-gray-400">CPU</span>
                    <span className="text-sm font-mono text-gray-200">{selectedNode.metrics.cpu}</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#161B22] p-2 rounded border border-gray-800">
                    <span className="text-sm text-gray-400">Memory</span>
                    <span className="text-sm font-mono text-gray-200">{selectedNode.metrics.memory}</span>
                  </div>
                  <div className="flex justify-between items-center bg-[#161B22] p-2 rounded border border-gray-800">
                    <span className="text-sm text-gray-400">Latency</span>
                    <span className="text-sm font-mono text-gray-200">{selectedNode.metrics.latency}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        </div>

        {/* Legend */}
        <div className="absolute bottom-6 left-6 flex items-center gap-6 bg-[#0D1117] px-4 py-2 rounded-lg border border-gray-800 z-10 pointer-events-none">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-gray-600" />
            <span className="text-xs text-gray-400">Healthy</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <span className="text-xs text-gray-400">Warning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <span className="text-xs text-gray-400">Critical</span>
          </div>
        </div>

      </div>
    </div>
  );
}
