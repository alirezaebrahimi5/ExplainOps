import React, { useState, useEffect } from 'react';
import { Activity, Server, Database, XCircle, CheckCircle2, ArrowRight, Globe, AlertTriangle, RefreshCw, Code2 } from 'lucide-react';
import { mvpContext } from '../data/mockData';

type TraceStatus = 'success' | 'error' | 'pending';

interface TraceNode {
  id: string;
  name: string;
  type: 'client' | 'gateway' | 'service' | 'database';
  status: TraceStatus;
  duration: string;
  error?: string;
  payload?: string;
  response?: string;
}

interface Trace {
  id: string;
  endpoint: string;
  timestamp: string;
  status: TraceStatus;
  nodes: TraceNode[];
}

const mockTraces: Trace[] = [
  {
    id: 'TRC-9042',
    endpoint: 'POST /api/v1/checkout',
    timestamp: 'Just now',
    status: 'error',
    nodes: [
      { id: 'n1', name: 'Web Client', type: 'client', status: 'success', duration: '12ms', payload: '{"cart_id": "c_123", "amount": 4500}', response: '{"status": "forwarded"}' },
      { id: 'n2', name: 'API Gateway', type: 'gateway', status: 'success', duration: '45ms', payload: '{"cart_id": "c_123", "amount": 4500}', response: '{"status": "forwarded"}' },
      { id: 'n3', name: 'Auth Service', type: 'service', status: 'success', duration: '110ms', payload: '{"token": "ey..."}', response: '{"user_id": "u_456", "valid": true}' },
      { id: 'n4', name: 'Payment Worker', type: 'service', status: 'error', duration: '5000ms', error: 'Connection timeout to Stripe API', payload: '{"user_id": "u_456", "amount": 4500}', response: 'Error: ETIMEDOUT' }
    ]
  },
  {
    id: 'TRC-9041',
    endpoint: 'GET /api/v1/users/me',
    timestamp: '2 mins ago',
    status: 'error',
    nodes: [
      { id: 'n1', name: 'Mobile App', type: 'client', status: 'success', duration: '45ms', payload: '{}', response: '{"status": "forwarded"}' },
      { id: 'n2', name: 'API Gateway', type: 'gateway', status: 'success', duration: '30ms', payload: '{}', response: '{"status": "forwarded"}' },
      { id: 'n3', name: 'Auth Service', type: 'service', status: 'error', duration: '1200ms', error: 'DB Connection Pool Exhausted', payload: '{"token": "ey..."}', response: 'Error: Pool Exhausted' },
      { id: 'n4', name: 'Postgres DB', type: 'database', status: 'pending', duration: '-' }
    ]
  },
  {
    id: 'TRC-9040',
    endpoint: 'GET /api/v1/search?q=logs',
    timestamp: '5 mins ago',
    status: 'success',
    nodes: [
      { id: 'n1', name: 'Web Client', type: 'client', status: 'success', duration: '15ms', payload: '{"q": "logs"}', response: '{"status": "forwarded"}' },
      { id: 'n2', name: 'API Gateway', type: 'gateway', status: 'success', duration: '25ms', payload: '{"q": "logs"}', response: '{"status": "forwarded"}' },
      { id: 'n3', name: 'Search API', type: 'service', status: 'success', duration: '85ms', payload: '{"q": "logs"}', response: '{"results": [...] }' },
      { id: 'n4', name: 'ElasticSearch', type: 'database', status: 'success', duration: '12ms', payload: '{"query": {"match": {"message": "logs"}}}', response: '{"hits": 42}' }
    ]
  }
];

const defaultMvpTrace = mockTraces.find((t) => t.id === 'TRC-9041') ?? mockTraces[0];

interface DataflowProps {
  focusTraceId?: string | null;
  onFocusTraceApplied?: () => void;
}

export default function Dataflow({ focusTraceId, onFocusTraceApplied }: DataflowProps) {
  const [selectedTrace, setSelectedTrace] = useState<Trace>(defaultMvpTrace);
  const [activeNodeIndex, setActiveNodeIndex] = useState<number>(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [isRetrying, setIsRetrying] = useState(false);

  useEffect(() => {
    if (!focusTraceId) return;
    const t = mockTraces.find((x) => x.id === focusTraceId);
    if (t) {
      setSelectedTrace(t);
      onFocusTraceApplied?.();
    }
  }, [focusTraceId, onFocusTraceApplied]);

  // Simulate live flow animation
  useEffect(() => {
    setActiveNodeIndex(0);
    setSelectedNodeId(null);
    const interval = setInterval(() => {
      setActiveNodeIndex((prev) => {
        if (prev < selectedTrace.nodes.length - 1) return prev + 1;
        clearInterval(interval);
        return prev;
      });
    }, 800);
    return () => clearInterval(interval);
  }, [selectedTrace, isRetrying]);

  const handleRetry = () => {
    setIsRetrying(true);
    setTimeout(() => setIsRetrying(false), 100); // trigger re-render and animation reset
  };

  const getNodeIcon = (type: string) => {
    switch (type) {
      case 'client': return <Globe className="w-6 h-6" />;
      case 'gateway': return <Activity className="w-6 h-6" />;
      case 'database': return <Database className="w-6 h-6" />;
      default: return <Server className="w-6 h-6" />;
    }
  };

  const selectedNode = selectedTrace.nodes.find(n => n.id === selectedNodeId);

  const errorNodes = selectedTrace.nodes.filter((n) => n.status === 'error');
  const failureSummary =
    selectedTrace.status === 'error' && errorNodes.length > 0
      ? errorNodes.map((n) => `${n.name}: ${n.error ?? 'Error'}`).join(' · ')
      : null;

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100 mb-2">Live Dataflow</h2>
          <p className="text-gray-400">Trace requests through the system to pinpoint exactly where and how failures occur.</p>
          <p className="text-xs text-gray-500 font-mono mt-2">
            Default trace matches ISSUE-001 · {mvpContext.analysisWindowLabel}
          </p>
        </div>
        <button 
          onClick={handleRetry}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <RefreshCw className={`w-4 h-4 ${isRetrying ? 'animate-spin' : ''}`} />
          Retry Request
        </button>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        {/* Traces List */}
        <div className="w-80 flex flex-col bg-[#161B22] border border-gray-800 rounded-xl overflow-hidden shrink-0">
          <div className="p-4 border-b border-gray-800 bg-gray-800/20">
            <h3 className="font-semibold text-gray-200">Recent Traces</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            {mockTraces.map(trace => (
              <button
                key={trace.id}
                onClick={() => setSelectedTrace(trace)}
                className={`w-full text-left p-3 rounded-lg transition-colors flex items-start gap-3 ${
                  selectedTrace.id === trace.id ? 'bg-gray-800' : 'hover:bg-gray-800/50'
                }`}
              >
                {trace.status === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-gray-400">{trace.id}</span>
                    <span className="text-[10px] text-gray-500">{trace.timestamp}</span>
                  </div>
                  <p className="text-sm font-medium text-gray-200 truncate mt-1">{trace.endpoint}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Flow Visualization & Details */}
        <div className="flex-1 flex flex-col gap-6 min-w-0">
          <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 sm:p-8 flex flex-col relative min-h-0 flex-[2] overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 shrink-0">
              <div className="min-w-0">
                <h3 className="text-xl font-bold text-gray-100 break-words">{selectedTrace.endpoint}</h3>
                <p className="text-sm text-gray-400 font-mono mt-1 truncate">Trace ID: {selectedTrace.id}</p>
              </div>
              <div className={`px-3 py-1 rounded-full border text-sm font-medium flex items-center gap-2 shrink-0 ${
                selectedTrace.status === 'success' ? 'bg-green-500/10 border-green-500/20 text-green-400' : 'bg-red-500/10 border-red-500/20 text-red-400'
              }`}>
                {selectedTrace.status === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                {selectedTrace.status === 'success' ? 'Completed' : 'Failed'}
              </div>
            </div>

            {failureSummary && (
              <div className="shrink-0 mb-4 rounded-lg border border-red-500/25 bg-red-500/10 px-4 py-3 text-sm text-red-100">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  <div className="min-w-0">
                    <span className="text-xs font-semibold uppercase tracking-wider text-red-300 block mb-1">
                      Failure summary
                    </span>
                    <p className="break-words leading-relaxed">{failureSummary}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Flow Diagram — scroll horizontally; no absolute tooltips (prevents overflow clipping) */}
            <div className="flex-1 min-h-[11rem] max-h-[min(50vh,22rem)] w-full overflow-x-auto overflow-y-auto py-2 px-2">
              <div className="flex items-center min-w-max mx-auto gap-0 pb-2 pt-1">
                {selectedTrace.nodes.map((node, index) => {
                  const isActive = index <= activeNodeIndex;
                  const isFailed = node.status === 'error' && isActive;
                  const isSelected = selectedNodeId === node.id;
                  
                  return (
                    <React.Fragment key={node.id}>
                      {/* Node */}
                      <div className="flex flex-col items-center w-[5.5rem] sm:w-24 shrink-0">
                        <button 
                          onClick={() => setSelectedNodeId(node.id)}
                          disabled={!isActive}
                          className={`w-16 h-16 rounded-2xl flex items-center justify-center border-2 transition-all duration-500 relative z-10 ${
                            !isActive ? 'bg-gray-800/50 border-gray-700 text-gray-600 cursor-not-allowed' :
                            isFailed ? 'bg-red-900/20 border-red-500 text-red-400 shadow-[0_0_20px_rgba(239,68,68,0.3)] hover:bg-red-900/40 cursor-pointer' :
                            'bg-blue-900/20 border-blue-500 text-blue-400 shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:bg-blue-900/40 cursor-pointer'
                          } ${isSelected ? 'ring-4 ring-white/20' : ''}`}
                        >
                          {getNodeIcon(node.type)}
                          
                          {/* Status Badge */}
                          {isActive && (
                            <div className={`absolute -top-2 -right-2 w-6 h-6 rounded-full flex items-center justify-center border-2 border-[#161B22] ${
                              isFailed ? 'bg-red-500 text-white' : 'bg-green-500 text-white'
                            }`}>
                              {isFailed ? <XCircle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                            </div>
                          )}
                        </button>
                        
                        <div className="mt-3 text-center w-full px-0.5">
                          <p className={`text-xs sm:text-sm font-medium leading-tight break-words ${isActive ? 'text-gray-200' : 'text-gray-500'}`}>{node.name}</p>
                          <p className="text-[10px] sm:text-xs font-mono text-gray-500 mt-1">{isActive ? node.duration : '...'}</p>
                          {isFailed && isActive && node.error && (
                            <p className="text-[10px] text-red-400/90 mt-1.5 leading-snug break-words line-clamp-3" title={node.error}>
                              {node.error}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Connector */}
                      {index < selectedTrace.nodes.length - 1 && (
                        <div className="w-16 sm:w-24 h-0.5 mx-1 sm:mx-2 relative flex items-center shrink-0">
                          <div className="absolute inset-0 bg-gray-800" />
                          <div 
                            className="absolute inset-y-0 left-0 bg-blue-500 transition-all duration-500 ease-linear"
                            style={{ 
                              width: index < activeNodeIndex ? '100%' : '0%',
                              backgroundColor: (index === activeNodeIndex - 1 && selectedTrace.nodes[index+1].status === 'error') ? '#EF4444' : '#3B82F6'
                            }}
                          />
                          <ArrowRight className={`absolute -right-3 w-5 h-5 transition-colors duration-500 ${
                            index < activeNodeIndex ? (selectedTrace.nodes[index+1].status === 'error' ? 'text-red-500' : 'text-blue-500') : 'text-gray-700'
                          }`} />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Node Details Panel */}
          {selectedNode && (
            <div className="bg-[#161B22] border border-gray-800 rounded-xl flex flex-col min-h-0 max-h-[min(50vh,24rem)] flex-1 animate-in slide-in-from-bottom-4 overflow-hidden">
              <div className="p-4 border-b border-gray-800 flex flex-wrap items-start gap-3 bg-gray-800/20 shrink-0">
                <Code2 className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div className="min-w-0 flex-1">
                  <h3 className="font-semibold text-gray-200 break-words">Node Details: {selectedNode.name}</h3>
                  {selectedNode.status === 'error' && selectedNode.error && (
                    <p className="mt-2 text-xs font-medium bg-red-500/10 text-red-400 px-2 py-2 rounded border border-red-500/20 break-words">
                      {selectedNode.error}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Request Payload</h4>
                  <pre className="bg-[#0D1117] border border-gray-800 rounded-lg p-3 text-xs sm:text-sm font-mono text-gray-300 overflow-x-auto max-w-full whitespace-pre-wrap break-words">
                    {selectedNode.payload ? JSON.stringify(JSON.parse(selectedNode.payload), null, 2) : 'No payload data'}
                  </pre>
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">Response</h4>
                  <pre className={`bg-[#0D1117] border border-gray-800 rounded-lg p-3 text-xs sm:text-sm font-mono overflow-x-auto max-w-full whitespace-pre-wrap break-words ${
                    selectedNode.status === 'error' ? 'text-red-400' : 'text-gray-300'
                  }`}>
                    {selectedNode.response ? (
                      selectedNode.response.startsWith('{') ? JSON.stringify(JSON.parse(selectedNode.response), null, 2) : selectedNode.response
                    ) : 'No response data'}
                  </pre>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
