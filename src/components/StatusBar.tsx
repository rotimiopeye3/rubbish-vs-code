import React from 'react';
import { GitBranch, RefreshCcw, Cpu, AlertCircle } from 'lucide-react';
import { useIDEStore } from '../store';

export function StatusBar() {
  const { activeFileId, files } = useIDEStore();
  const activeFile = files.find(f => f.id === activeFileId);

  return (
    <div className="h-6 bg-blue-600 text-white flex items-center px-3 justify-between text-[10px] shrink-0">
      <div className="flex items-center gap-4 h-full">
        <button className="flex items-center gap-1 hover:bg-blue-500 px-2 h-full cursor-pointer transition-colors">
          <GitBranch size={10} />
          main*
        </button>
        <div className="flex items-center gap-1 opacity-80">
          <RefreshCcw size={10} />
          Syncing...
        </div>
      </div>
      
      <div className="flex items-center gap-4 h-full">
        <div className="flex items-center gap-2 opacity-90">
          {activeFile?.language || 'Plain Text'}
        </div>
        <div className="flex items-center gap-2 opacity-90">
          UTF-8
        </div>
        <button className="flex items-center gap-1 hover:bg-blue-500 px-2 h-full cursor-pointer transition-colors group">
          <Cpu size={10} className="group-hover:animate-pulse" />
          Pulse Stable
        </button>
        <button className="flex items-center gap-1 hover:bg-blue-500 px-2 h-full cursor-pointer transition-colors">
          0 
          <AlertCircle size={10} />
        </button>
      </div>
    </div>
  );
}
