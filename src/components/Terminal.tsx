import React from 'react';
import { Terminal as XTerm } from 'xterm';
import { FitAddon } from 'xterm-addon-fit';
import 'xterm/css/xterm.css';
import { useIDEStore } from '../store';
import { X, Maximize2, Minimize2, Terminal as TerminalIcon } from 'lucide-react';

export function Terminal() {
  const terminalRef = React.useRef<HTMLDivElement>(null);
  const xtermRef = React.useRef<XTerm | null>(null);
  const { isTerminalOpen, toggleTerminal, terminalHeight } = useIDEStore();

  React.useEffect(() => {
    if (!terminalRef.current || !isTerminalOpen) return;

    const term = new XTerm({
      cursorBlink: true,
      theme: {
        background: '#0d1117',
        foreground: '#c9d1d9',
        cursor: '#58a6ff',
        selectionBackground: '#264f78',
      },
      fontSize: 12,
      fontFamily: 'Menlo, Monaco, "Courier New", monospace',
    });

    let isDisposed = false;
    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);
    term.open(terminalRef.current);
    
    // Exhaustive safety check for xterm internal renderer state
    const safeFit = () => {
      if (isDisposed) return;
      try {
        const core = (term as any)._core;
        const renderService = core?._renderService;
        
        // Ensure the terminal is attached, has a renderer, and dimensions are measurable
        if (
          terminalRef.current && 
          term.element && 
          term.element.offsetParent && // Ensure it's visible in the DOM
          renderService && 
          renderService.dimensions && 
          renderService.dimensions.actualCellWidth > 0
        ) {
          fitAddon.fit();
        }
      } catch (e) {
        // Silence dimensions errors during transitions (e.g. parent display: none or animation)
      }
    };

    const fitId = requestAnimationFrame(safeFit);

    term.writeln('\x1b[1;32mWelcome to OmniCode Virtual Terminal\x1b[0m');
    term.writeln('Type commands like \x1b[33mls\x1b[0m, \x1b[33mpwd\x1b[0m, or \x1b[33mdate\x1b[0m.');
    term.write('\r\n$ ');

    let currentLine = '';

    term.onData(async (data) => {
      if (data === '\r') { // Enter
        term.write('\r\n');
        if (currentLine.trim()) {
          try {
            const resp = await fetch('/api/terminal', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ command: currentLine })
            });
            const result = await resp.json();
            if (result.stdout) term.write(result.stdout.replace(/\n/g, '\r\n'));
            if (result.stderr) term.write(`\x1b[31m${result.stderr.replace(/\n/g, '\r\n')}\x1b[0m`);
            if (result.error) term.write(`\x1b[31mError: ${result.error}\x1b[0m\r\n`);
          } catch (e) {
            term.write(`\x1b[31mFailed to execute command\x1b[0m\r\n`);
          }
        }
        term.write('$ ');
        currentLine = '';
      } else if (data === '\u007F') { // Backspace
        if (currentLine.length > 0) {
          currentLine = currentLine.slice(0, -1);
          term.write('\b \b');
        }
      } else {
        currentLine += data;
        term.write(data);
      }
    });

    xtermRef.current = term;

    const resizeObserver = new ResizeObserver(() => {
      if (!isDisposed) {
        requestAnimationFrame(safeFit);
      }
    });

    if (terminalRef.current) {
      resizeObserver.observe(terminalRef.current);
    }

    return () => {
      isDisposed = true;
      cancelAnimationFrame(fitId);
      resizeObserver.disconnect();
      term.dispose();
    };
  }, [isTerminalOpen]);

  if (!isTerminalOpen) return null;

  return (
    <div 
      className="bg-[#0d1117] border-t border-[#30363d] flex flex-col"
      style={{ height: `${terminalHeight}px` }}
    >
      <div className="h-9 flex items-center justify-between px-4 bg-[#0d1117] border-b border-[#30363d] shrink-0">
        <div className="flex items-center gap-6 h-full">
          <button className="text-[11px] font-bold border-b-2 border-blue-500 pb-2 translate-y-[4.5px] text-[#c9d1d9]">TERMINAL</button>
          <button className="text-[11px] font-bold opacity-40 pb-2 translate-y-[4.5px] hover:opacity-100 transition-opacity">DEBUG CONSOLE</button>
          <button className="text-[11px] font-bold opacity-40 pb-2 translate-y-[4.5px] hover:opacity-100 transition-opacity">OUTPUT</button>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-gray-400 opacity-40 hover:opacity-100 hover:text-white cursor-pointer"><Maximize2 size={12} /></button>
          <button onClick={toggleTerminal} className="text-gray-400 opacity-40 hover:opacity-100 hover:text-white cursor-pointer"><X size={12} /></button>
        </div>
      </div>
      <div ref={terminalRef} className="flex-1 p-2 overflow-hidden px-4" />
    </div>
  );
}
