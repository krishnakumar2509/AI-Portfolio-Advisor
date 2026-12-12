import { useMemo, useState } from "react";
import {
  deleteChatSession,
  getChatHistory,
  saveChatHistory,
} from "../services/storage";

function formatTimestamp(iso) {
  if (!iso) return "";
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

function ChatHistory({ onOpenSession, onNavigate }) {
  const [sessions, setSessions] = useState(() => getChatHistory());
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSessions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) => {
      const title = (s.title || "").toLowerCase();
      const summary = (s.advice?.summary || "").toLowerCase();
      const goal = (s.inputProfile?.careerGoal || "").toLowerCase();
      return title.includes(q) || summary.includes(q) || goal.includes(q);
    });
  }, [sessions, searchQuery]);

  const handleDelete = (sessionId) => {
    const updated = deleteChatSession(sessionId);
    setSessions(updated);
  };

  const handleClearAll = () => {
    saveChatHistory([]);
    setSessions([]);
  };

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">ADVISOR ARCHIVE</p>
          <h1>Chat History</h1>
          <p className="page-description">
            Reopen, review, or manage your previous AI Advisor career consultations.
          </p>
        </div>

        <div className="button-row">
          {sessions.length > 0 && (
            <button
              type="button"
              className="danger-button"
              onClick={handleClearAll}
            >
              Clear All History
            </button>
          )}
          <button
            type="button"
            className="primary-button"
            onClick={() => onNavigate && onNavigate("AI Advisor")}
          >
            ✳ New AI Consultation
          </button>
        </div>
      </div>

      <div className="notice-banner info">
        <strong>Local Persistence Note:</strong> No external database is currently configured on the backend, so conversations are saved locally in your browser&apos;s <code>localStorage</code>. They remain available after refreshing this browser, but will not sync across different browsers or devices.
      </div>

      {sessions.length > 0 && (
        <div className="toolbar-row">
          <input
            type="text"
            className="search-input"
            placeholder="Search saved conversations by role, skill, or summary..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <span className="badge">
            {filteredSessions.length} conversation
            {filteredSessions.length === 1 ? "" : "s"}
          </span>
        </div>
      )}

      {sessions.length === 0 ? (
        <div className="empty-state-box">
          <h3>No saved conversations yet</h3>
          <p>
            Whenever you generate advice in AI Advisor, your consultation and follow-up messages are saved here automatically.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={() => onNavigate && onNavigate("AI Advisor")}
          >
            Open AI Advisor
          </button>
        </div>
      ) : filteredSessions.length === 0 ? (
        <div className="empty-state-box">
          <h3>No matching conversations</h3>
          <p>Try a different search term to locate your saved session.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => setSearchQuery("")}
          >
            Clear Search
          </button>
        </div>
      ) : (
        <div className="stack-gap">
          {filteredSessions.map((session) => {
            const followupsCount = Array.isArray(session.messages)
              ? session.messages.filter((m) => m.role === "user").length
              : 0;
            return (
              <article className="chat-history-item" key={session.id}>
                <div className="chat-history-meta">
                  <div
                    className="button-row"
                    style={{ marginBottom: "8px", alignItems: "center" }}
                  >
                    {session.inputProfile?.careerGoal && (
                      <span className="badge badge-blue">
                        {session.inputProfile.careerGoal}
                      </span>
                    )}
                    <span className="badge">
                      {followupsCount} follow-up
                      {followupsCount === 1 ? "" : "s"}
                    </span>
                  </div>

                  <h3>{session.title || "AI Career Consultation"}</h3>

                  {session.advice?.summary && (
                    <p>{session.advice.summary}</p>
                  )}

                  <span className="chat-history-date">
                    Saved {formatTimestamp(session.updatedAt || session.createdAt)}
                  </span>
                </div>

                <div className="button-row">
                  <button
                    type="button"
                    className="accent-button"
                    onClick={() => onOpenSession && onOpenSession(session)}
                  >
                    Open Conversation
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    onClick={() => handleDelete(session.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default ChatHistory;
