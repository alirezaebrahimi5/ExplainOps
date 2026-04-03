import React from 'react';
import { Book, Terminal, AlertTriangle, Network, Search, PlayCircle, FileText, MessageCircle, Lightbulb, ChevronRight } from 'lucide-react';

export default function HelpCenter() {
  return (
    <div className="h-full flex flex-col animate-in fade-in duration-500 overflow-y-auto pb-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-100 mb-2">Help Center</h2>
        <p className="text-gray-400">Learn how ExplainOps works and how to get the most out of your monitoring.</p>
      </div>

      {/* Quick Start Video */}
      <div className="bg-[#161B22] border border-gray-800 rounded-xl p-8 mb-8 relative overflow-hidden group cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="w-full md:w-1/3 aspect-video bg-[#0D1117] rounded-lg border border-gray-700 flex items-center justify-center relative overflow-hidden shadow-lg">
            <PlayCircle className="w-16 h-16 text-blue-500 opacity-80 group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div className="flex-1">
            <span className="text-blue-400 font-semibold text-sm tracking-wider uppercase mb-2 block">Quick Start</span>
            <h3 className="text-2xl font-bold text-gray-100 mb-3">ExplainOps in 3 Minutes</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Watch this quick tutorial to see how to connect your first Docker host, navigate the system graph, and use AI to diagnose a failing microservice.
            </p>
            <button className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-2">
              Watch Video <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* How it Works Steps */}
      <h3 className="text-xl font-bold text-gray-100 mb-6">How ExplainOps Works</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
        {[
          { icon: Terminal, title: '1. Connect', desc: 'Agent connects to Docker socket and streams logs & events.' },
          { icon: Network, title: '2. Map', desc: 'Automatically builds a dependency graph of your services.' },
          { icon: Search, title: '3. Detect', desc: 'Rules engine spots anomalies, errors, and latency spikes.' },
          { icon: Lightbulb, title: '4. Explain', desc: 'AI analyzes the context and provides plain-English root causes.' }
        ].map((step, i) => (
          <div key={i} className="bg-[#161B22] border border-gray-800 rounded-xl p-6 relative">
            <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center mb-4">
              <step.icon className="w-5 h-5 text-blue-400" />
            </div>
            <h4 className="text-gray-200 font-semibold mb-2">{step.title}</h4>
            <p className="text-sm text-gray-400">{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Documentation Categories */}
      <h3 className="text-xl font-bold text-gray-100 mb-6">Documentation</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors cursor-pointer">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-500/10 rounded-lg shrink-0">
              <Book className="w-6 h-6 text-blue-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-200 mb-2">Core Concepts</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-blue-400 transition-colors">Understanding the System Graph</li>
                <li className="hover:text-blue-400 transition-colors">How AI Root Cause Analysis works</li>
                <li className="hover:text-blue-400 transition-colors">Navigating the Dataflow view</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors cursor-pointer">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-green-500/10 rounded-lg shrink-0">
              <AlertTriangle className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-200 mb-2">Alerts & Rules</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-blue-400 transition-colors">Creating custom alert rules</li>
                <li className="hover:text-blue-400 transition-colors">Setting up Slack integration</li>
                <li className="hover:text-blue-400 transition-colors">Configuring PagerDuty routing</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors cursor-pointer">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-purple-500/10 rounded-lg shrink-0">
              <Terminal className="w-6 h-6 text-purple-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-200 mb-2">Agent Configuration</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-blue-400 transition-colors">Installing the Go Agent</li>
                <li className="hover:text-blue-400 transition-colors">Securing Docker TLS connections</li>
                <li className="hover:text-blue-400 transition-colors">Filtering ignored containers</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#161B22] border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-colors cursor-pointer">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-yellow-500/10 rounded-lg shrink-0">
              <FileText className="w-6 h-6 text-yellow-400" />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-gray-200 mb-2">API & Integrations</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="hover:text-blue-400 transition-colors">REST API Reference</li>
                <li className="hover:text-blue-400 transition-colors">Exporting logs to external systems</li>
                <li className="hover:text-blue-400 transition-colors">Webhooks configuration</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Support Banner */}
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-blue-500/20 rounded-full">
            <MessageCircle className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h4 className="text-gray-200 font-semibold">Still need help?</h4>
            <p className="text-sm text-gray-400">Our support team is available 24/7 to assist you.</p>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          Contact Support
        </button>
      </div>
    </div>
  );
}
