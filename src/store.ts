import { create } from 'zustand';
import { type FileSystemItem, type IDEState, INITIAL_FILES } from './types';

interface IDEActions {
  setActiveFile: (id: string | null) => void;
  updateFileContent: (id: string, content: string) => void;
  addFile: (name: string, parentId: string, type?: 'file' | 'folder', content?: string) => void;
  deleteFile: (id: string) => void;
  setSidebarWidth: (width: number) => void;
  setTerminalHeight: (height: number) => void;
  toggleSidebar: () => void;
  toggleTerminal: () => void;
  setActivityTab: (tab: IDEState['activityTab']) => void;
  setTheme: (theme: IDEState['theme']) => void;
  importFile: (name: string, content: string) => void;
  renameFile: (id: string, newName: string) => void;
}

// We'll install zustand manually in the next step
export const useIDEStore = create<IDEState & IDEActions>((set) => ({
  files: INITIAL_FILES,
  activeFileId: 'app-tsx',
  sidebarWidth: 260,
  terminalHeight: 200,
  isSidebarOpen: true,
  isTerminalOpen: true,
  theme: 'vs-dark',
  activityTab: 'explorer',

  setActiveFile: (id) => set({ activeFileId: id }),
  updateFileContent: (id, content) => set((state) => ({
    files: state.files.map(f => f.id === id ? { ...f, content } : f)
  })),
  addFile: (name, parentId, type = 'file', content = '') => set((state) => {
    const id = Math.random().toString(36).substring(7);
    const newFile: FileSystemItem = {
      id,
      name,
      type,
      parentId,
      content: type === 'file' ? content : undefined,
      language: type === 'file' ? getLanguageExtension(name) : undefined
    };
    return { files: [...state.files, newFile], activeFileId: type === 'file' ? id : state.activeFileId };
  }),
  deleteFile: (id) => set((state) => ({
    files: state.files.filter(f => f.id !== id),
    activeFileId: state.activeFileId === id ? null : state.activeFileId
  })),
  setSidebarWidth: (width) => set({ sidebarWidth: width }),
  setTerminalHeight: (height) => set({ terminalHeight: height }),
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  toggleTerminal: () => set((state) => ({ isTerminalOpen: !state.isTerminalOpen })),
  setActivityTab: (tab) => set({ activityTab: tab, isSidebarOpen: true }),
  setTheme: (theme) => set({ theme }),
  importFile: (name, content) => set((state) => {
    const id = `import-${Date.now()}`;
    const newFile: FileSystemItem = {
      id,
      name,
      type: 'file',
      parentId: 'root',
      content,
      language: getLanguageExtension(name)
    };
    return { files: [...state.files, newFile], activeFileId: id };
  }),
  renameFile: (id, newName) => set((state) => ({
    files: state.files.map(f => f.id === id ? { ...f, name: newName, language: f.type === 'file' ? getLanguageExtension(newName) : f.language } : f)
  }))
}));

function getLanguageExtension(filename: string) {
  const ext = filename.split('.').pop()?.toLowerCase();
  switch (ext) {
    case 'js':
    case 'jsx': return 'javascript';
    case 'ts':
    case 'tsx': return 'typescript';
    case 'py': return 'python';
    case 'java': return 'java';
    case 'cpp':
    case 'cc': return 'cpp';
    case 'html': return 'html';
    case 'css': return 'css';
    case 'json': return 'json';
    case 'md': return 'markdown';
    default: return 'plaintext';
  }
}
