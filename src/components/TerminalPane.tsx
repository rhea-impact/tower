import { useEffect, useRef } from "react";

interface Props {
  sessionId: string;
}

function TerminalPane({ sessionId }: Props) {
  const termRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // xterm.js will be initialized here
    // For now, placeholder showing we'll connect a PTY via Tauri shell plugin
    const el = termRef.current;
    if (!el) return;

    // TODO: Initialize xterm.js Terminal, attach to Tauri PTY
    // const term = new Terminal({ cursorBlink: true, theme: { background: '#1a1a2e' } });
    // const fitAddon = new FitAddon();
    // term.loadAddon(fitAddon);
    // term.open(el);
    // fitAddon.fit();

    return () => {
      // term.dispose();
    };
  }, [sessionId]);

  return (
    <div className="terminal-pane" ref={termRef}>
      <div className="terminal-placeholder">
        <p>Terminal for session {sessionId.slice(0, 8)}...</p>
        <p className="muted">xterm.js + Tauri PTY — coming next</p>
      </div>
    </div>
  );
}

export default TerminalPane;
