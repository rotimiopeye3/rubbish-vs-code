import React from 'react';
import { 
  Search as SearchIcon, 
  GitBranch, 
  Play, 
  Terminal as TerminalIcon, 
  AlertCircle,
  Bug,
  History,
  GitCommit,
  ArrowUpCircle,
  ArrowDownCircle,
  RefreshCcw,
  Plus
} from 'lucide-react';
import { useIDEStore } from '../store';
import { cn } from '../lib/utils';

export function SearchView() {
  return (
    <div className="flex flex-col h-full bg-[#0d1117] text-[#cccccc]">
      <div className="p-4 text-[11px] font-bold uppercase tracking-widest opacity-60">Search</div>
      <div className="px-4 py-2">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Search" 
            className="w-full bg-[#010409] border border-[#30363d] rounded px-3 py-1.5 text-xs focus:border-blue-500 outline-none transition-colors"
          />
          <SearchIcon size={14} className="absolute right-3 top-2 opacity-40" />
        </div>
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-20">
        <SearchIcon size={48} className="mb-4" />
        <p className="text-sm">Search results will appear here.</p>
      </div>
    </div>
  );
}

export function GitView() {
  const [repoUrl, setRepoUrl] = React.useState('');
  
  return (
    <div className="flex flex-col h-full bg-[#0d1117] text-[#cccccc]">
      <div className="p-4 text-[11px] font-bold uppercase tracking-widest opacity-60 flex justify-between">
        <span>Source Control</span>
        <div className="flex gap-2">
          <RefreshCcw size={14} className="opacity-40 hover:opacity-100 cursor-pointer" />
          <GitCommit size={14} className="opacity-40 hover:opacity-100 cursor-pointer" />
        </div>
      </div>

      <div className="px-3 mb-4">
        <div className="bg-[#161b22] p-4 rounded-md border border-[#30363d] space-y-3">
          <p className="text-[10px] text-gray-500 font-medium">CLONE FROM REPOSITORY</p>
          <input 
            type="text" 
            value={repoUrl}
            onChange={(e) => setRepoUrl(e.target.value)}
            placeholder="https://github.com/..." 
            className="w-full bg-[#010409] border border-[#30363d] rounded px-2 py-1.5 text-[11px] focus:border-blue-500 outline-none"
          />
          <button className="w-full bg-[#238636] hover:bg-[#2ea043] text-white text-[11px] py-1.5 rounded font-bold transition-colors cursor-pointer shadow-sm">
            Clone Repository
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="px-3 space-y-1">
          <div className="flex items-center justify-between text-xs py-1 opacity-60 border-b border-[#2b2b2b] mb-2">
            <span>Changes</span>
            <span className="bg-[#37373d] px-1 rounded">2</span>
          </div>
          <GitChangeItem name="App.tsx" status="M" />
          <GitChangeItem name="package.json" status="M" />
        </div>
      </div>

      <div className="mt-auto p-3 border-t border-[#2b2b2b] flex justify-around text-gray-400">
        <GitBranch size={16} title="Branches" className="hover:text-white cursor-pointer" />
        <History size={16} title="History" className="hover:text-white cursor-pointer" />
        <ArrowUpCircle size={16} title="Push" className="hover:text-white cursor-pointer" />
        <ArrowDownCircle size={16} title="Pull" className="hover:text-white cursor-pointer" />
      </div>
    </div>
  );
}

function GitChangeItem({ name, status }: { name: string, status: string }) {
  return (
    <div className="flex items-center justify-between py-1 px-2 hover:bg-[#2a2d2e] rounded group cursor-pointer">
      <div className="flex items-center gap-2 overflow-hidden">
        <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0" />
        <span className="text-xs truncate">{name}</span>
      </div>
      <div className="flex items-center gap-2">
        <span className={cn(
          "text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded",
          status === 'M' ? "text-yellow-500" : "text-green-500"
        )}>
          {status}
        </span>
        <Plus size={14} className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-white" />
      </div>
    </div>
  );
}

export function DebugView() {
  return (
    <div className="flex flex-col h-full bg-[#0d1117] text-[#cccccc]">
      <div className="p-4 text-[11px] font-bold uppercase tracking-widest opacity-60 flex justify-between">
        <span>Run & Debug</span>
        <Play size={14} className="text-green-500 hover:text-green-400 cursor-pointer opacity-60" />
      </div>

      <div className="px-3 mb-4">
        <button className="w-full bg-[#238636] hover:bg-[#2ea043] text-white text-[11px] py-1.5 rounded font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm">
          <Bug size={14} />
          Start Debugging
        </button>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 px-3">
        <DebugSection title="Variables" />
        <DebugSection title="Watch" />
        <DebugSection title="Call Stack" />
        <DebugSection title="Breakpoints" />
      </div>
    </div>
  );
}

function DebugSection({ title }: { title: string }) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-1 text-[11px] font-bold opacity-40 cursor-pointer hover:bg-[#161b22] p-1 rounded transition-colors uppercase tracking-tight">
        <Play size={10} className="rotate-90 fill-current" />
        {title}
      </div>
    </div>
  );
}
