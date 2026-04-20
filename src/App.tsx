import React from 'react';
import { useIDEStore } from './store';
import { ActivityBar } from './components/ActivityBar';
import { Explorer } from './components/Explorer';
import { CodeEditor } from './components/Editor';
import { Terminal } from './components/Terminal';
import { StatusBar } from './components/StatusBar';
import { motion, AnimatePresence } from 'motion/react';
import { Search, GitBranch, Play, Blocks } from 'lucide-react';

import { SearchView, GitView, DebugView } from './components/SidebarViews';

export default function App() {
  const { isSidebarOpen, activityTab, sidebarWidth } = useIDEStore();

  const renderSidebarContent = () => {
    switch (activityTab) {
      case 'explorer': return <Explorer />;
      case 'search': return <SearchView />;
      case 'git': return <GitView />;
      case 'debug': return <DebugView />;
      case 'plugins': return <SidebarPlaceholder icon={Blocks} title="Extensions" />;
      default: return null;
    }
  };

  return (
    <div className="h-screen flex flex-col font-sans select-none overflow-hidden bg-[#010409] text-gray-300">
      {/* Elegant Dark Header */}
      <header className="h-10 border-b border-[#30363d] flex items-center justify-between px-4 bg-[#0d1117] shrink-0">
        <div className="flex items-center space-x-4">
          <div className="flex space-x-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]"></div>
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#27c93f]"></div>
          </div>
          <span className="text-xs font-semibold opacity-60 tracking-wider uppercase">OmniCode — Project: Horizon-OS</span>
        </div>
        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-2 bg-[#161b22] px-3 py-1 rounded border border-[#30363d] text-[10px]">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="opacity-80">Synced with GitHub</span>
          </div>
          <div className="text-[10px] font-mono opacity-40">Build: 1.4.0-stable</div>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <ActivityBar />
        
        <AnimatePresence mode="popLayout">
          {isSidebarOpen && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: sidebarWidth, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.2, ease: "easeInOut" }}
              className="h-full border-r border-[#30363d] overflow-hidden flex flex-col"
            >
              <div className="flex-1 overflow-hidden">
                {renderSidebarContent()}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex-1 flex flex-col min-w-0 bg-[#0d1117]">
          <CodeEditor />
          <Terminal />
        </div>
      </div>
      
      <StatusBar />
    </div>
  );
}

function SidebarPlaceholder({ icon: Icon, title }: { icon: any, title: string }) {
  return (
    <div className="flex flex-col h-full bg-[#0d1117] text-[#cccccc]">
      <div className="p-3 text-xs font-bold uppercase tracking-wider opacity-60">
        {title}
      </div>
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center opacity-20">
        <Icon size={48} className="mb-4" />
        <p className="text-sm">{title} coming soon...</p>
      </div>
    </div>
  );
}
