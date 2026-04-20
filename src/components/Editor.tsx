import React from 'react';
import Editor from '@monaco-editor/react';
import { useIDEStore } from '../store';
import { Loader2 } from 'lucide-react';

export function CodeEditor() {
  const { files, activeFileId, updateFileContent, theme } = useIDEStore();
  
  const activeFile = files.find(f => f.id === activeFileId);

  if (!activeFile) {
    return (
      <div className="flex-1 bg-[#0d1117] flex flex-col items-center justify-center text-[#666666]">
        <img 
          src="https://picsum.photos/seed/code/200/200" 
          alt="Placeholder" 
          className="opacity-5 grayscale mb-8"
          referrerPolicy="no-referrer"
        />
        <p className="text-lg font-light italic tracking-tight opacity-40">Ready to build something amazing...</p>
      </div>
    );
  }

  return (
    <div className="flex-1 h-full relative group bg-[#0d1117]">
      <div className="absolute top-0 left-0 right-0 h-9 bg-[#010409] flex items-center border-b border-[#30363d] z-10 transition-colors">
        <div className="flex items-center px-4 h-full bg-[#0d1117] border-r border-[#30363d] border-t-2 border-t-blue-500">
          <span className="text-[11px] font-bold text-blue-400 mr-2 uppercase tracking-tight">{activeFile.language === 'typescript' ? 'TS' : 'JS'}</span>
          <span className="text-xs text-[#c9d1d9]">
            {activeFile.name}
          </span>
          <span className="ml-3 text-[10px] opacity-40 hover:opacity-100 cursor-pointer">×</span>
        </div>
      </div>
      <div className="pt-9 h-full">
        <Editor
          height="100%"
          theme="vs-dark"
          language={activeFile.language || 'typescript'}
          value={activeFile.content || ''}
          onChange={(value) => updateFileContent(activeFile.id, value || '')}
          loading={
            <div className="flex h-full items-center justify-center bg-[#0d1117]">
              <Loader2 className="animate-spin text-blue-500" />
            </div>
          }
          options={{
            fontSize: 14,
            minimap: { enabled: true },
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            wordWrap: 'on',
            lineNumbers: 'on',
            renderWhitespace: 'selection',
            fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          }}
        />
      </div>
    </div>
  );
}
