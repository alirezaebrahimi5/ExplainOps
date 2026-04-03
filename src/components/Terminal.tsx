import React, { useState, useEffect, useRef } from 'react';
import { Terminal as TerminalIcon, Play, Square, RotateCcw } from 'lucide-react';
import { Issue, mockIssues } from '../data/mockData';

interface TerminalProps {
  onAnalyzeComplete: (issues: Issue[]) => void;
}

export default function Terminal({ onAnalyzeComplete }: TerminalProps) {
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [output]);

  const runAnalysis = async () => {
    if (isRunning) return;
    setIsRunning(true);
    setOutput(['$ dockerdebug analyze', '']);
    
    const delay = (ms: number) => new Promise(res => setTimeout(res, ms));

    await delay(500);
    setOutput(prev => [...prev, '🔍 Connecting to Docker daemon... OK']);
    await delay(600);
    setOutput(prev => [...prev, '📡 Streaming logs from 12 containers... OK']);
    await delay(700);
    setOutput(prev => [...prev, '📊 Collecting container lifecycle events... OK']);
    await delay(800);
    setOutput(prev => [...prev, '🧠 Running Correlation Engine...']);
    await delay(1000);
    setOutput(prev => [...prev, '⚙️ Applying Root Cause Rules (V1)...']);
    await delay(1200);
    
    let currentOutput = [...output, '🔍 Connecting to Docker daemon... OK', '📡 Streaming logs from 12 containers... OK', '📊 Collecting container lifecycle events... OK', '🧠 Running Correlation Engine...', '⚙️ Applying Root Cause Rules (V1)...', ''];
    
    for (let i = 0; i < mockIssues.length; i++) {
      const issue = mockIssues[i];
      currentOutput = [
        ...currentOutput,
        `🚨 Issue #${i + 1}:`,
        `Service: ${issue.service}`,
        '',
        `📌 Root Cause:`,
        `${issue.rootCause}`,
        '',
        `🔗 Failure Chain:`,
        issue.failureChain.join(' → '),
        '',
        `📊 Evidence:`,
        ...issue.evidence.map(e => `- ${e}`),
        '',
        '----------------------------------------',
        ''
      ];
      setOutput(currentOutput);
      await delay(800);
    }

    setOutput(prev => [...prev, '✅ Analysis complete. Found 3 issues.']);
    setIsRunning(false);
    onAnalyzeComplete(mockIssues);
  };

  const clearTerminal = () => {
    setOutput([]);
    onAnalyzeComplete([]);
  };

  return (
    <div className="flex flex-col h-full bg-[#0D1117] rounded-xl border border-gray-800 overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-3 bg-[#161B22] border-b border-gray-800">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-4 h-4 text-gray-400" />
          <span className="text-sm font-mono text-gray-300">dockerdebug CLI</span>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={runAnalysis}
            disabled={isRunning}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
          >
            {isRunning ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {isRunning ? 'Running...' : 'Run Analyze'}
          </button>
          <button 
            onClick={clearTerminal}
            disabled={isRunning}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-gray-800 rounded-md transition-colors disabled:opacity-50"
            title="Clear Terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      
      <div className="flex-1 p-4 overflow-y-auto font-mono text-sm text-gray-300 whitespace-pre-wrap">
        {output.length === 0 ? (
          <div className="text-gray-500 italic">
            Click "Run Analyze" to start the root cause analysis...
          </div>
        ) : (
          output.map((line, i) => {
            // Syntax highlighting for terminal output
            let highlightedLine = line;
            let className = "leading-relaxed";
            
            if (line.startsWith('$')) {
              className += " text-blue-400 font-semibold";
            } else if (line.startsWith('🚨')) {
              className += " text-red-400 font-bold mt-2";
            } else if (line.startsWith('📌') || line.startsWith('🔗') || line.startsWith('📊')) {
              className += " text-yellow-300 font-semibold";
            } else if (line.startsWith('✅')) {
              className += " text-green-400 font-bold";
            } else if (line.startsWith('- ')) {
              className += " text-gray-400 pl-2";
            }

            return (
              <div key={i} className={className}>
                {highlightedLine}
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
