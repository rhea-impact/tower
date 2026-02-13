import { useState } from "react";
import Sidebar from "./components/Sidebar";
import TerminalPane from "./components/TerminalPane";
import ChatPanel from "./components/ChatPanel";

export interface Session {
  id: string;
  title: string;
  projectDir: string;
  age: string;
  lifecycle: string;
  active: boolean;
}

function App() {
  const [sessions, _setSessions] = useState<Session[]>([]);
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <div className="app">
      <Sidebar
        sessions={sessions}
        activeSession={activeSession}
        onSelect={setActiveSession}
        onChatToggle={() => setChatOpen(!chatOpen)}
      />
      <main className="workspace">
        {activeSession ? (
          <TerminalPane sessionId={activeSession} />
        ) : (
          <div className="empty-state">
            <h2>Tower</h2>
            <p>Select a session or press <kbd>C</kbd> to search</p>
          </div>
        )}
      </main>
      {chatOpen && <ChatPanel onClose={() => setChatOpen(false)} />}
    </div>
  );
}

export default App;
