import type { Session } from "../App";

interface Props {
  sessions: Session[];
  activeSession: string | null;
  onSelect: (id: string) => void;
  onChatToggle: () => void;
}

function Sidebar({ sessions, activeSession, onSelect, onChatToggle }: Props) {
  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h1>Tower</h1>
        <button className="icon-btn" onClick={onChatToggle} title="Chat (C)">
          ?
        </button>
      </div>
      <div className="session-list">
        {sessions.length === 0 ? (
          <p className="muted">No sessions loaded</p>
        ) : (
          sessions.map((s) => (
            <div
              key={s.id}
              className={`session-item ${s.id === activeSession ? "active" : ""}`}
              onClick={() => onSelect(s.id)}
            >
              <span className="session-title">{s.title}</span>
              <span className="session-meta">
                {s.age} {s.lifecycle && `· ${s.lifecycle}`}
              </span>
            </div>
          ))
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
