import React, { useState } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, AlertOctagon, Clock, Lightbulb, Activity, Calendar, Gauge, GitMerge } from 'lucide-react';

const timeDataMap: Record<string, any[]> = {
  '24h': [
    { time: '00:00', errors: 12, requests: 1500 },
    { time: '04:00', errors: 8, requests: 1200 },
    { time: '08:00', errors: 45, requests: 4500 },
    { time: '12:00', errors: 120, requests: 8000 },
    { time: '16:00', errors: 85, requests: 6500 },
    { time: '20:00', errors: 25, requests: 3000 },
    { time: '24:00', errors: 15, requests: 1800 },
  ],
  '7d': [
    { time: 'Mon', errors: 120, requests: 15000 },
    { time: 'Tue', errors: 80, requests: 12000 },
    { time: 'Wed', errors: 450, requests: 45000 },
    { time: 'Thu', errors: 1200, requests: 80000 },
    { time: 'Fri', errors: 850, requests: 65000 },
    { time: 'Sat', errors: 250, requests: 30000 },
    { time: 'Sun', errors: 150, requests: 18000 },
  ],
  '30d': [
    { time: 'Week 1', errors: 1200, requests: 150000 },
    { time: 'Week 2', errors: 800, requests: 120000 },
    { time: 'Week 3', errors: 4500, requests: 450000 },
    { time: 'Week 4', errors: 1200, requests: 800000 },
  ],
  '1y': [
    { time: 'Jan', errors: 12000, requests: 1500000 },
    { time: 'Feb', errors: 8000, requests: 1200000 },
    { time: 'Mar', errors: 45000, requests: 4500000 },
    { time: 'Apr', errors: 12000, requests: 8000000 },
  ]
};

const causeData = [
  { cause: 'Postgres / auth dependency', count: 178 },
  { cause: 'DB pool / connection refused', count: 145 },
  { cause: 'Stripe API timeout', count: 85 },
  { cause: 'OOM / memory limit', count: 42 },
  { cause: 'Config / missing env', count: 28 },
];

const COLORS = ['#EF4444', '#F59E0B', '#3B82F6', '#8B5CF6', '#10B981'];

interface AnalyzeProps {
  onViewLogs: (service: string | null, query: string) => void;
}

export default function Analyze({ onViewLogs }: AnalyzeProps) {
  const [timeRange, setTimeRange] = useState('24h');

  const timeData = timeDataMap[timeRange] || timeDataMap['24h'];

  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500 overflow-y-auto pb-8">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-100 mb-2">System Analysis</h2>
          <p className="text-gray-400">Historical trends, error rates, and AI-driven root cause summaries.</p>
        </div>
        
        <div className="flex items-center gap-2 bg-[#161B22] border border-gray-800 rounded-lg p-1">
          <Calendar className="w-4 h-4 text-gray-500 ml-2" />
          {(['24h', '7d', '30d', '1y'] as const).map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
                timeRange === range ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800'
              }`}
            >
              {range === '24h' ? '24h' : range === '7d' ? '1 Week' : range === '30d' ? '1 Month' : '1 Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-red-500/10 text-red-400 rounded-lg">
              <AlertOctagon className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-medium">Total Errors ({timeRange})</p>
              <h3 className="text-2xl font-bold text-gray-100">
                {timeData.reduce((acc, curr) => acc + curr.errors, 0).toLocaleString()}
              </h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-red-400">
            <TrendingUp className="w-4 h-4" />
            <span>+12% from previous period</span>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-500/10 text-blue-400 rounded-lg">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-medium">Mean Time To Resolve</p>
              <h3 className="text-2xl font-bold text-gray-100">14m</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-green-400">
            <TrendingUp className="w-4 h-4 rotate-180" />
            <span>-5m from previous period</span>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-500/10 text-green-400 rounded-lg">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400 font-medium">System Uptime</p>
              <h3 className="text-2xl font-bold text-gray-100">99.8%</h3>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-sm text-red-400">
            <TrendingUp className="w-4 h-4 rotate-180" />
            <span>-0.1% from previous period</span>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Error Trend */}
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-200 mb-6">Error Rate Over Time</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timeData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" vertical={false} />
                <XAxis dataKey="time" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                  itemStyle={{ color: '#E5E7EB' }}
                />
                <Line type="monotone" dataKey="errors" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, fill: '#EF4444' }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Causes */}
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <h3 className="text-lg font-semibold text-gray-200 mb-6">Top Root Causes ({timeRange})</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={causeData} layout="vertical" margin={{ left: 40 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                <XAxis type="number" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="cause" type="category" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} width={120} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                  cursor={{ fill: '#374151', opacity: 0.4 }}
                />
                <Bar dataKey="count" radius={[0, 4, 4, 0]}>
                  {causeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Performance & Dataflow Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Performance Scatter/Bar */}
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-6">
            <Gauge className="w-5 h-5 text-orange-400" />
            <h3 className="text-lg font-semibold text-gray-200">Endpoint Latency (P99)</h3>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={[
                { endpoint: '/api/v1/auth', latency: 1200 },
                { endpoint: '/api/v1/feed', latency: 850 },
                { endpoint: '/api/v1/users', latency: 450 },
                { endpoint: '/api/v1/stats', latency: 320 },
                { endpoint: '/health', latency: 45 },
              ]} layout="vertical" margin={{ left: 80 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
                <XAxis type="number" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="endpoint" type="category" stroke="#9CA3AF" fontSize={12} tickLine={false} axisLine={false} width={100} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1F2937', border: '1px solid #374151', borderRadius: '0.5rem' }}
                  cursor={{ fill: '#374151', opacity: 0.4 }}
                  formatter={(value: number) => [`${value}ms`, 'Latency']}
                />
                <Bar dataKey="latency" fill="#F59E0B" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Dataflow Insights */}
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 flex flex-col">
          <div className="flex items-center gap-2 mb-6">
            <GitMerge className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold text-gray-200">Dataflow Bottlenecks</h3>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto">
            <div className="p-4 bg-[#0D1117] border border-gray-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-200">API Gateway → Auth Service</span>
                <span className="text-xs font-mono text-red-400 bg-red-400/10 px-2 py-0.5 rounded border border-red-400/20">45% Drop Rate</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">Circuit breaker tripped 14 times in the last hour due to downstream timeouts. Check auth-service DB connections.</p>
            </div>
            <div className="p-4 bg-[#0D1117] border border-gray-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-200">Feed Service → User Service</span>
                <span className="text-xs font-mono text-orange-400 bg-orange-400/10 px-2 py-0.5 rounded border border-orange-400/20">N+1 Query</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">Sequential requests detected. Batching requests could reduce P99 latency by ~600ms.</p>
            </div>
            <div className="p-4 bg-[#0D1117] border border-gray-800 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-200">Payment Worker → Stripe API</span>
                <span className="text-xs font-mono text-yellow-400 bg-yellow-400/10 px-2 py-0.5 rounded border border-yellow-400/20">Rate Limited</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">External API returning 429 Too Many Requests. Implement exponential backoff.</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Insights & Fixes */}
      <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-blue-500/20 rounded-lg">
            <Lightbulb className="w-5 h-5 text-blue-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-200">AI Insights & Recommended Fixes</h3>
        </div>

        <div className="space-y-4">
          <div className="p-4 bg-[#0D1117] border border-gray-800 rounded-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-gray-200 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500"></span>
                  Database Connection Pool Exhaustion
                </h4>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  This issue accounts for roughly 42% of failed requests in the current window (see ISSUE-001). It aligns with `postgres-db` restart noise and connection refused spikes from `auth-service` during the same period.
                </p>
                <div className="mt-4">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Suggested Fix</span>
                  <p className="text-sm text-blue-400 mt-1 font-mono bg-blue-500/10 inline-block px-3 py-1.5 rounded border border-blue-500/20">
                    Increase pool size in auth-service config: max_connections=100
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onViewLogs('auth-service', 'connection refused')}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                View Occurrences
              </button>
            </div>
          </div>

          <div className="p-4 bg-[#0D1117] border border-gray-800 rounded-lg">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h4 className="text-gray-200 font-medium flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  Stripe API Timeout
                </h4>
                <p className="text-sm text-gray-400 mt-2 leading-relaxed">
                  The `payment-worker` is experiencing intermittent timeouts when calling the Stripe API. This is likely due to network latency spikes or Stripe rate limiting.
                </p>
                <div className="mt-4">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Suggested Fix</span>
                  <p className="text-sm text-blue-400 mt-1 font-mono bg-blue-500/10 inline-block px-3 py-1.5 rounded border border-blue-500/20">
                    Implement exponential backoff retry logic in payment-worker
                  </p>
                </div>
              </div>
              <button 
                onClick={() => onViewLogs('payment-worker', 'timeout')}
                className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-gray-200 text-sm font-medium rounded-lg transition-colors whitespace-nowrap"
              >
                View Occurrences
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
