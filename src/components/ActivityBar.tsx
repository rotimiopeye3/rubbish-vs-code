import React from 'react';
import { 
  Files, 
  Search, 
  GitBranch, 
  Play, 
  Blocks, 
  Settings, 
  UserCircle 
} from 'lucide-react';
import { useIDEStore } from '../store';
import { cn } from '../lib/utils';

export function ActivityBar() {
  const { activityTab, setActivityTab } = useIDEStore();

  const tabs = [
    { id: 'explorer', icon: Files },
    { id: 'search', icon: Search },
    { id: 'git', icon: GitBranch },
    { id: 'debug', icon: Play },
    { id: 'plugins', icon: Blocks },
  ] as const;

  return (
    <div className="w-12 h-full bg-[#0d1117] border-r border-[#30363d] flex flex-col items-center py-4 gap-6 shrink-0 z-20">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setActivityTab(tab.id)}
          className={cn(
            "p-2 hover:text-white transition-opacity cursor-pointer",
            activityTab === tab.id ? "text-white border-l-2 border-blue-500 opacity-100" : "text-gray-400 opacity-40 hover:opacity-100"
          )}
        >
          <tab.icon size={22} strokeWidth={1.5} />
        </button>
      ))}
      <div className="mt-auto flex flex-col items-center gap-6 py-4 text-gray-400">
        <UserCircle size={22} className="opacity-40 hover:opacity-100 cursor-pointer" />
        <Settings size={22} className="opacity-40 hover:opacity-100 cursor-pointer" />
      </div>
    </div>
  );
}
