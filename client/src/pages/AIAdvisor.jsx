import { useState } from "react";
import {
  generateCareerAdvice,
  sendAdvisorFollowup,
} from "../services/api";
import {
  getStoredProfile,
  logActivity,
  upsertChatSession,
} from "../services/storage";

function buildInitialFormFromProfile(profile) {
  const skillsText = Array.isArray(profile.skills)
    ? profile.skills.join(", ")
    : "";
  const goalText = profile.careerGoal
    ? `Become a job-ready ${profile.careerGoal}`
    : "";
  const expText = profile.degree
    ? `${profile.degree}${profile.graduationYear ? ` (${profile.graduationYear})` : ""}`
    : "";
  return {
    skills: skillsText,
    experience: expText,
    interests: "",
    careerGoal: profile.careerGoal || "Full Stack Developer",
    goals: goalText,
  };
}

function renderAdviceTextOrObj(item) {
  if (typeof item === "string") return { title: item, detail: "" };
  if (!item || typeof item !== "object") return { title: String(item), detail: "" };
  return {
    title: item.title || item.skill || item.topic || item.name || "Recommendation",
    detail:
      item.fitReason ||
      item.reason ||
      item.description ||
      item.action ||
      item.type ||
      "",
    meta: item.readiness || item.priority || item.difficulty || item.phase || "",
    technologies: Array.isArray(item.technologies) ? item.technologies : [],
  };
}

function AIAdvisor({ loadedSession, onSessionChange, onNavigate }) {
  const [form, setForm] = useState(() => {
    if (loadedSession?.inputProfile) {
      return {
        skills: loadedSession.inputProfile.skills || "",
        experience: loadedSession.inputProfile.experience || "",
        interests: loadedSession.inputProfile.interests || "",
        careerGoal:
          loadedSession.inputProfile.careerGoal || "Full Stack Developer",
        goals: loadedSession.inputProfile.goals || "",
      };
    }
    return buildInitialFormFromProfile(getStoredProfile());
  });
  const [currentSession, setCurrentSession] = useState(loadedSession || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [followupInput, setFollowupInput] = useState("");
  const [followupLoading, setFollowupLoading] = useState(false);
  const [followupError, setFollowupError] = useState("");

  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleLoadFromProfile = () => {
    const profile = getStoredProfile();
    setForm(buildInitialFormFromProfile(profile));
    setError("");
  };

  const handleNewSession = () => {
    setCurrentSession(null);
    if (typeof onSessionChange === "function") {
      onSessionChange(null);
    }
    setError("");
    setFollowupError("");
  };

  const handleGenerateAdvice = async (e) => {
    e.preventDefault();

    if (!form.skills.trim() || !form.goals.trim()) {
      setError(
        "Please enter both your current technical skills and your career goals."
      );
      return;
    }

    setLoading(true);
    setError("");
    setFollowupError("");

    try {
      const response = await generateCareerAdvice({
        skills: form.skills.trim(),
        experience: form.experience.trim(),
        interests: form.interests.trim(),
        careerGoal: form.careerGoal.trim(),
        goals: form.goals.trim(),
      });

      const now = new Date().toISOString();
      const sessionTitle = `${form.careerGoal || "Career Advice"} — ${form.skills
        .split(",")
        .slice(0, 3)
        .map((s) => s.trim())
        .filter(Boolean)
        .join(", ")}`;

      const newSession = {
        id: `chat-${Date.now()}`,
        title: sessionTitle || "AI Career Consultation",
        createdAt: now,
        updatedAt: now,
        inputProfile: { ...form },
        advice: response.advice,
        messages: [],
      };

      upsertChatSession(newSession);
      setCurrentSession(newSession);
      if (typeof onSessionChange === "function") {
        onSessionChange(newSession);
      }

      logActivity(
        "advisor",
        "Generated AI career advice",
        form.careerGoal || form.goals.slice(0, 60)
      );
    } catch (err) {
      setError(err.message || "Failed to generate career advice.");
    } finally {
      setLoading(false);
    }
  };

  const handleFollowupSubmit = async (e) => {
    e.preventDefault();
    if (!currentSession) return;

    const cleanQuestion = followupInput.trim();
    if (!cleanQuestion) {
      setFollowupError("Please enter a follow-up question.");
      return;
    }

    setFollowupLoading(true);
    setFollowupError("");

    const userMsg = {
      id: `msg-u-${Date.now()}`,
      role: "user",
      content: cleanQuestion,
      timestamp: new Date().toISOString(),
    };

    const existingMessages = currentSession.messages || [];

    try {
      const response = await sendAdvisorFollowup({
        question: cleanQuestion,
        context: {
          ...currentSession.inputProfile,
          summary: currentSession.advice?.summary || "",
        },
        history: existingMessages,
      });

      const assistantMsg = {
        id: `msg-a-${Date.now() + 1}`,
        role: "assistant",
        content: response.reply,
        timestamp: new Date().toISOString(),
      };

      const updatedSession = {
        ...currentSession,
        updatedAt: new Date().toISOString(),
        messages: [...existingMessages, userMsg, assistantMsg],
      };

      upsertChatSession(updatedSession);
      setCurrentSession(updatedSession);
      if (typeof onSessionChange === "function") {
        onSessionChange(updatedSession);
      }
      setFollowupInput("");
    } catch (err) {
      setFollowupError(err.message || "Failed to send follow-up question.");
    } finally {
      setFollowupLoading(false);
    }
  };

  const advice = currentSession?.advice || null;

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">AI CAREER MENTOR</p>
          <h1>AI Advisor</h1>
          <p className="page-description">
            Get personalized career recommendations, skill gap analysis, project ideas, and a roadmap powered by AI.
          </p>
        </div>

        <div className="button-row">
          {currentSession && (
            <button
              type="button"
              className="secondary-button"
              onClick={handleNewSession}
            >
              + New Consultation
            </button>
          )}
          <button
            type="button"
            className="secondary-button"
            onClick={() => onNavigate && onNavigate("Chat History")}
          >
            ◷ Chat History
          </button>
        </div>
      </div>

      <div className="advisor-layout">
        {/* Input Form Panel */}
        <section className="content-card">
          <div className="section-title" style={{ marginBottom: "18px" }}>
            <h3>Your Career Profile</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={handleLoadFromProfile}
              onKeyDown={(e) => e.key === "Enter" && handleLoadFromProfile()}
            >
              SYNC PROFILE
            </span>
          </div>

          <form onSubmit={handleGenerateAdvice} className="stack-gap">
            <div className="module-field">
              <label htmlFor="advisor-skills">Technical Skills *</label>
              <textarea
                id="advisor-skills"
                name="skills"
                rows="3"
                value={form.skills}
                onChange={handleFieldChange}
                placeholder="e.g. JavaScript, React.js, Node.js, MongoDB, SQL"
              />
            </div>

            <div className="module-field">
              <label htmlFor="advisor-role">Target Career Role</label>
              <select
                id="advisor-role"
                name="careerGoal"
                value={form.careerGoal}
                onChange={handleFieldChange}
              >
                <option value="Full Stack Developer">Full Stack Developer</option>
                <option value="Frontend Developer">Frontend Developer</option>
                <option value="Backend Developer">Backend Developer</option>
                <option value="Data Analyst">Data Analyst</option>
                <option value="AI/ML Engineer">AI/ML Engineer</option>
                <option value="DevOps Engineer">DevOps Engineer</option>
              </select>
            </div>

            <div className="module-field">
              <label htmlFor="advisor-experience">Experience & Education</label>
              <input
                id="advisor-experience"
                name="experience"
                value={form.experience}
                onChange={handleFieldChange}
                placeholder="e.g. MCA student, 1 internship, 2 personal projects"
              />
            </div>

            <div className="module-field">
              <label htmlFor="advisor-interests">Interests</label>
              <input
                id="advisor-interests"
                name="interests"
                value={form.interests}
                onChange={handleFieldChange}
                placeholder="e.g. AI apps, SaaS dashboards, scalable APIs"
              />
            </div>

            <div className="module-field">
              <label htmlFor="advisor-goals">Career Goals *</label>
              <textarea
                id="advisor-goals"
                name="goals"
                rows="3"
                value={form.goals}
                onChange={handleFieldChange}
                placeholder="Describe your target role, timeline, and what you want help with..."
              />
            </div>

            {error && (
              <div className="notice-banner error" style={{ marginBottom: 0 }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="primary-button"
              style={{ width: "100%" }}
              disabled={loading}
            >
              {loading ? "Analyzing..." : "✳ Generate Career Advice"}
            </button>
          </form>
        </section>

        {/* Results Panel */}
        <section className="content-card">
          {loading ? (
            <div className="empty-state-box" style={{ borderStyle: "solid" }}>
              <h3>Generating personalized career advice...</h3>
              <p>
                The AI is evaluating your skills, identifying gaps, and structuring project and roadmap recommendations.
              </p>
            </div>
          ) : !advice ? (
            <div className="empty-state-box">
              <h3>Ready for your career analysis</h3>
              <p>
                Review or fill in your skills and career goals on the left, then click{" "}
                <strong>Generate Career Advice</strong> to receive tailored recommendations.
              </p>
              <button
                type="button"
                className="secondary-button"
                onClick={handleLoadFromProfile}
              >
                Load Skills from My Profile
              </button>
            </div>
          ) : (
            <div>
              <div className="advisor-section-block">
                <div className="card-header-row" style={{ marginBottom: "10px" }}>
                  <h3>Career Summary</h3>
                  <span className="badge badge-blue">
                    {currentSession.inputProfile?.careerGoal || "Saved to History"}
                  </span>
                </div>
                <p style={{ fontSize: "14px", color: "#262626", lineHeight: 1.7 }}>
                  {advice.summary}
                </p>
              </div>

              {advice.careerPaths?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Recommended Career Paths</h3>
                  {advice.careerPaths.map((item, idx) => {
                    const parsed = renderAdviceTextOrObj(item);
                    return (
                      <div className="advisor-item-card" key={`cp-${idx}`}>
                        <div className="card-header-row">
                          <strong>{parsed.title}</strong>
                          {parsed.meta && (
                            <span className="badge badge-blue">{parsed.meta}</span>
                          )}
                        </div>
                        {parsed.detail && <p>{parsed.detail}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {advice.missingSkills?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Missing Skills & Knowledge Gaps</h3>
                  {advice.missingSkills.map((item, idx) => {
                    const parsed = renderAdviceTextOrObj(item);
                    return (
                      <div className="advisor-item-card" key={`gap-${idx}`}>
                        <div className="card-header-row">
                          <strong>{parsed.title}</strong>
                          {parsed.meta && (
                            <span className="badge badge-amber">{parsed.meta}</span>
                          )}
                        </div>
                        {parsed.detail && <p>{parsed.detail}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {advice.projects?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Suggested Portfolio Projects</h3>
                  {advice.projects.map((item, idx) => {
                    const parsed = renderAdviceTextOrObj(item);
                    return (
                      <div className="advisor-item-card" key={`proj-${idx}`}>
                        <div className="card-header-row">
                          <strong>{parsed.title}</strong>
                          {parsed.meta && <span className="badge">{parsed.meta}</span>}
                        </div>
                        {parsed.detail && <p>{parsed.detail}</p>}
                        {parsed.technologies.length > 0 && (
                          <div className="tag-list" style={{ marginTop: "8px" }}>
                            {parsed.technologies.map((tech) => (
                              <span className="tag-chip" key={tech}>
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {advice.learningRoadmap?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Recommended Learning Roadmap</h3>
                  {advice.learningRoadmap.map((item, idx) => {
                    const parsed = renderAdviceTextOrObj(item);
                    return (
                      <div className="advisor-item-card" key={`rm-${idx}`}>
                        <div className="card-header-row">
                          <strong>{parsed.title}</strong>
                          {parsed.meta && <span className="badge">{parsed.meta}</span>}
                        </div>
                        {parsed.detail && <p>{parsed.detail}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {advice.actionableSuggestions?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Actionable Next Steps</h3>
                  <ul
                    style={{
                      paddingLeft: "18px",
                      fontSize: "13px",
                      color: "#404040",
                      lineHeight: 1.7,
                    }}
                  >
                    {advice.actionableSuggestions.map((step, idx) => (
                      <li key={`step-${idx}`} style={{ marginBottom: "6px" }}>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {advice.resources?.length > 0 && (
                <div className="advisor-section-block">
                  <h3>Recommended Resources</h3>
                  {advice.resources.map((item, idx) => {
                    const parsed = renderAdviceTextOrObj(item);
                    return (
                      <div className="advisor-item-card" key={`res-${idx}`}>
                        <div className="card-header-row">
                          <strong>{parsed.title}</strong>
                          {item.topic && <span className="badge">{item.topic}</span>}
                        </div>
                        {parsed.detail && <p>{parsed.detail}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Follow-up Conversation */}
              <div className="advisor-section-block">
                <h3>Ask Follow-Up Questions</h3>
                <p style={{ fontSize: "12px", color: "#737373" }}>
                  Continue this consultation with the AI advisor. All follow-ups are saved automatically in Chat History.
                </p>

                {currentSession.messages?.length > 0 && (
                  <div className="followup-thread">
                    {currentSession.messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`chat-bubble ${msg.role}`}
                      >
                        {msg.content}
                      </div>
                    ))}
                  </div>
                )}

                {followupError && (
                  <div
                    className="notice-banner error"
                    style={{ marginTop: "12px", marginBottom: 0 }}
                  >
                    {followupError}
                  </div>
                )}

                <form className="followup-form" onSubmit={handleFollowupSubmit}>
                  <input
                    type="text"
                    value={followupInput}
                    onChange={(e) => setFollowupInput(e.target.value)}
                    placeholder="Ask a follow-up (e.g. Which project should I build first?)"
                    disabled={followupLoading}
                  />
                  <button
                    type="submit"
                    className="accent-button"
                    disabled={followupLoading}
                  >
                    {followupLoading ? "Sending..." : "Ask AI"}
                  </button>
                </form>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default AIAdvisor;
