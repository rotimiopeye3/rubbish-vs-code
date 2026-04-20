import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronRight, 
  ChevronDown, 
  FileCode, 
  Folder, 
  Hash, 
  FileJson, 
  FileText, 
  Plus, 
  Import,
  FileImage,
  Globe,
  Settings,
  Terminal,
  Type,
  FileDigit,
  Braces,
  Edit2,
  Trash2
} from 'lucide-react';
import { useIDEStore } from '../store';
import { cn } from '../lib/utils';
import { FileSystemItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ContextMenuState {
  x: number;
  y: number;
  itemId: string;
  itemType: 'file' | 'folder';
}

export function Explorer() {
  const { files, addFile, importFile } = useIDEStore();
  const [contextMenu, setContextMenu] = useState<ContextMenuState | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const rootFiles = files.filter(f => f.parentId === null || f.parentId === 'root');

  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (re) => {
        const content = re.target?.result as string;
        importFile(file.name, content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div className="flex flex-col h-full bg-[#0d1117] text-[#cccccc] select-none relative">
      <div className="p-4 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest opacity-60">
        <span>Explorer</span>
        <div className="flex gap-2">
          <button onClick={() => addFile('new-file.ts', 'root')} title="New File" className="opacity-40 hover:opacity-100 cursor-pointer">
            <Plus size={14} />
          </button>
          <button onClick={() => fileInputRef.current?.click()} title="Import File" className="opacity-40 hover:opacity-100 cursor-pointer">
            <Import size={14} />
          </button>
          <input type="file" ref={fileInputRef} onChange={handleImport} className="hidden" />
        </div>
      </div>
      
      <div className="flex-1 overflow-y-auto">
        <div className="py-1">
          {rootFiles.map(file => (
            <FileItem key={file.id} item={file} level={1} onContextMenu={setContextMenu} editingId={editingId} setEditingId={setEditingId} />
          ))}
        </div>
      </div>

      <AnimatePresence>
        {contextMenu && (
          <ContextMenu 
            {...contextMenu} 
            onClose={() => setContextMenu(null)} 
            onRename={() => {
              setEditingId(contextMenu.itemId);
              setContextMenu(null);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function ContextMenu({ x, y, itemId, onClose, onRename }: ContextMenuState & { onClose: () => void, onRename: () => void }) {
  const { deleteFile } = useIDEStore();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed z-50 min-w-[160px] bg-[#161b22] border border-[#30363d] rounded-md shadow-xl py-1 transform -translate-x-1"
      style={{ top: y, left: x }}
      onClick={(e) => e.stopPropagation()}
    >
      <button 
        onClick={onRename}
        className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-blue-600 hover:text-white transition-colors text-left"
      >
        <Edit2 size={14} /> Rename
      </button>
      <button 
        onClick={() => {
          deleteFile(itemId);
          onClose();
        }}
        className="w-full flex items-center gap-2 px-3 py-1.5 text-xs hover:bg-red-600 hover:text-white transition-colors text-left"
      >
        <Trash2 size={14} /> Delete
      </button>
    </motion.div>
  );
}

interface FileItemProps {
  item: FileSystemItem;
  level: number;
  onContextMenu: (state: ContextMenuState) => void;
  editingId: string | null;
  setEditingId: (id: string | null) => void;
  key?: string | number;
}

function FileItem({ 
  item, 
  level, 
  onContextMenu, 
  editingId, 
  setEditingId 
}: FileItemProps) {
  const { activeFileId, setActiveFile, renameFile, files } = useIDEStore();
  const [isOpen, setIsOpen] = useState(true);
  const [newName, setNewName] = useState(item.name);
  
  const children = files.filter(f => f.parentId === item.id);
  const isActive = activeFileId === item.id;
  const isEditing = editingId === item.id;

  useEffect(() => {
    if (isEditing) setNewName(item.name);
  }, [isEditing, item.name]);

  const getIcon = () => {
    if (item.type === 'folder') return isOpen ? <ChevronDown size={14} className="opacity-40" /> : <ChevronRight size={14} className="opacity-40" />;
    const ext = item.name.split('.').pop()?.toLowerCase();
    switch (ext) {
      case 'ts':
      case 'tsx': return <FileCode size={16} className="text-[#3178c6]" />;
      case 'js':
      case 'jsx': return <FileCode size={16} className="text-[#f7df1e]" />;
      case 'css': return <Hash size={16} className="text-[#264de4]" />;
      case 'html': return <Globe size={16} className="text-[#e34c26]" />;
      case 'json': return <FileJson size={16} className="text-[#f5a623]" />;
      case 'md': return <FileText size={16} className="text-[#0052cc]" />;
      case 'py': return <Terminal size={14} className="text-[#3776ab]" />;
      case 'env': return <Settings size={14} className="text-[#fecb2f]" />;
      case 'txt': return <Type size={14} className="text-gray-400" />;
      case 'svg':
      case 'png':
      case 'jpg': return <FileImage size={14} className="text-purple-400" />;
      case 'config': return <Settings size={14} className="text-gray-500" />;
      default: return <FileText size={16} className="text-gray-500 opacity-60" />;
    }
  };

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onContextMenu({
      x: e.clientX,
      y: e.clientY,
      itemId: item.id,
      itemType: item.type
    });
  };

  const handleRenameSubmit = () => {
    if (newName.trim() && newName !== item.name) {
      renameFile(item.id, newName.trim());
    }
    setEditingId(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleRenameSubmit();
    if (e.key === 'Escape') setEditingId(null);
  };

  return (
    <div>
      <div
        className={cn(
          "flex items-center gap-1 py-1 cursor-pointer hover:bg-[#161b22] transition-colors rounded-sm mx-1 pr-2 group",
          isActive && "bg-blue-900/10 text-blue-300 border-l border-blue-500",
          !isActive && "opacity-80"
        )}
        style={{ paddingLeft: `${level * 12}px` }}
        onClick={() => {
          if (item.type === 'folder') setIsOpen(!isOpen);
          else setActiveFile(item.id);
        }}
        onContextMenu={handleContextMenu}
      >
        <div className="w-5 flex items-center justify-center shrink-0">
          {item.type === 'folder' ? getIcon() : null}
        </div>
        <div className="w-5 flex items-center justify-center shrink-0">
          {item.type === 'file' ? getIcon() : <Folder size={16} className="text-blue-400/60" />}
        </div>
        
        {isEditing ? (
          <input
            autoFocus
            className="bg-[#010409] border border-blue-500 text-[12px] px-1 w-full outline-none"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            onBlur={handleRenameSubmit}
            onKeyDown={handleKeyDown}
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <span className="text-[12px] truncate flex-1">{item.name}</span>
        )}
        
        {isActive && !isEditing && (
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"></div>
        )}
      </div>
      {item.type === 'folder' && isOpen && children.map(child => (
        <FileItem 
          key={child.id} 
          item={child} 
          level={level + 1} 
          onContextMenu={onContextMenu}
          editingId={editingId}
          setEditingId={setEditingId}
        />
      ))}
    </div>
  );
}
