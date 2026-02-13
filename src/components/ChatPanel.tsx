import { useState } from "react";

interface Props {
  onClose: () => void;
}

function ChatPanel({ onClose }: Props) {
  const [input, setInput] = useState("");
  const [messages, _setMessages] = useState<{ role: string; text: string }[]>(
    [],
  );

  return (
    <aside className="chat-panel">
      <div className="chat-header">
        <span>Session Navigator</span>
        <button className="icon-btn" onClick={onClose}>
          x
        </button>
      </div>
      <div className="chat-messages">
        {messages.length === 0 ? (
          <p className="muted">Ask anything about your sessions...</p>
        ) : (
          messages.map((m, i) => (
            <div key={i} className={`chat-msg ${m.role}`}>
              {m.text}
            </div>
          ))
        )}
      </div>
      <input
        className="chat-input"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Search sessions..."
        onKeyDown={(e) => {
          if (e.key === "Enter" && input.trim()) {
            // TODO: call ChatAgent via Tauri command
            setInput("");
          }
        }}
      />
    </aside>
  );
}

export default ChatPanel;
