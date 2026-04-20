export interface FileSystemItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  content?: string;
  language?: string;
  parentId: string | null;
}

export interface IDEState {
  files: FileSystemItem[];
  activeFileId: string | null;
  sidebarWidth: number;
  terminalHeight: number;
  isSidebarOpen: boolean;
  isTerminalOpen: boolean;
  theme: 'vs-dark' | 'light' | 'hc-black';
  activityTab: 'explorer' | 'search' | 'git' | 'debug' | 'plugins';
}

export const INITIAL_FILES: FileSystemItem[] = [
  {
    id: 'root',
    name: 'project',
    type: 'folder',
    parentId: null
  },
  {
    id: 'app-tsx',
    name: 'App.tsx',
    type: 'file',
    language: 'typescript',
    parentId: 'root',
    content: `import React from 'react';\n\nexport default function App() {\n  return (\n    <div className="flex items-center justify-center h-screen bg-slate-900 text-white">\n      <h1 className="text-4xl font-bold">Hello OmniCode</h1>\n    </div>\n  );\n}`
  },
  {
    id: 'index-css',
    name: 'index.css',
    type: 'file',
    language: 'css',
    parentId: 'root',
    content: `@import "tailwindcss";\n\nbody {\n  margin: 0;\n  padding: 0;\n}`
  },
  {
    id: 'readme-md',
    name: 'README.md',
    type: 'file',
    language: 'markdown',
    parentId: 'root',
    content: `# OmniCode IDE\n\nWelcome to your new full-stack IDE.\n\n## Features\n- Monaco Editor\n- Virtual Terminal\n- Multi-language support`
  }
];
