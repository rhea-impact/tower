use serde::{Deserialize, Serialize};
use tauri::Manager;

#[derive(Debug, Serialize, Deserialize)]
pub struct SessionInfo {
    pub id: String,
    pub title: String,
    pub project_dir: String,
    pub age: String,
    pub lifecycle: String,
}

/// List Claude Code sessions by shelling out to the Python commons library.
#[tauri::command]
fn list_sessions() -> Result<Vec<SessionInfo>, String> {
    // TODO: Call claude-session-commons via Python sidecar or direct JSONL parsing
    // For now, return empty — the frontend will show "No sessions loaded"
    Ok(vec![])
}

/// Spawn a PTY running `claude --resume <id>` in a given project directory.
#[tauri::command]
fn spawn_session(_session_id: String, _project_dir: String) -> Result<String, String> {
    // TODO: Use portable-pty to create a PTY, run claude --resume
    // Return a PTY handle ID that the frontend can attach xterm.js to
    Ok("pty-placeholder".to_string())
}

/// Fork: create a new session with context from the parent.
#[tauri::command]
fn fork_session(
    _parent_id: String,
    _instruction: String,
    _project_dir: String,
) -> Result<String, String> {
    // TODO: Spawn a new PTY with `claude` seeded with parent context + instruction
    Ok("fork-placeholder".to_string())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_shell::init())
        .invoke_handler(tauri::generate_handler![
            list_sessions,
            spawn_session,
            fork_session,
        ])
        .run(tauri::generate_context!())
        .expect("error while running Tower");
}
