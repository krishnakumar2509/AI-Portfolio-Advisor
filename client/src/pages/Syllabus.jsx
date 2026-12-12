import { useMemo, useState } from "react";
import { CAREER_PATHS, resolveCareerPathByGoal } from "../data/careerData";
import {
  getRoadmapProgressMap,
  getStoredProfile,
  logActivity,
  saveRoadmapProgressMap,
  saveStoredProfile,
} from "../services/storage";

const LEVELS = ["Beginner", "Intermediate", "Advanced"];

function Syllabus() {
  const initialProfile = useMemo(() => getStoredProfile(), []);
  const initialCareer = useMemo(
    () => resolveCareerPathByGoal(initialProfile.careerGoal),
    [initialProfile.careerGoal]
  );

  const [selectedCareerId, setSelectedCareerId] = useState(initialCareer.id);
  const [progressMap, setProgressMap] = useState(() => getRoadmapProgressMap());
  const [activeGoal, setActiveGoal] = useState(initialProfile.careerGoal || "");
  const [goalNotice, setGoalNotice] = useState("");

  const activeCareer = useMemo(() => {
    return (
      CAREER_PATHS.find((c) => c.id === selectedCareerId) || CAREER_PATHS[0]
    );
  }, [selectedCareerId]);

  const completedIds = useMemo(() => {
    const list = progressMap[activeCareer.id];
    return Array.isArray(list) ? list : [];
  }, [progressMap, activeCareer.id]);

  const totalTopics = activeCareer.roadmap.length;
  const completedCount = activeCareer.roadmap.filter((topic) =>
    completedIds.includes(topic.id)
  ).length;
  const overallPercent =
    totalTopics > 0 ? Math.round((completedCount / totalTopics) * 100) : 0;

  const toggleTopic = (topic) => {
    const current = Array.isArray(progressMap[activeCareer.id])
      ? progressMap[activeCareer.id]
      : [];
    const exists = current.includes(topic.id);
    const updatedList = exists
      ? current.filter((id) => id !== topic.id)
      : [...current, topic.id];

    const updatedMap = {
      ...progressMap,
      [activeCareer.id]: updatedList,
    };

    setProgressMap(updatedMap);
    saveRoadmapProgressMap(updatedMap);

    if (!exists) {
      logActivity(
        "roadmap",
        `Completed roadmap topic: ${topic.title}`,
        `${activeCareer.title} (${topic.level})`
      );
    }
  };

  const handleSetAsGoal = () => {
    const profile = getStoredProfile();
    saveStoredProfile({
      ...profile,
      careerGoal: activeCareer.title,
    });
    setActiveGoal(activeCareer.title);
    setGoalNotice(`"${activeCareer.title}" is now saved as your primary career goal.`);
    logActivity("career", "Set learning roadmap goal", activeCareer.title);
  };

  const handleResetRoadmap = () => {
    const updatedMap = {
      ...progressMap,
      [activeCareer.id]: [],
    };
    setProgressMap(updatedMap);
    saveRoadmapProgressMap(updatedMap);
  };

  const isCurrentGoal =
    activeGoal.toLowerCase() === activeCareer.title.toLowerCase();

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PERSONALIZED PATH</p>
          <h1>Learning Roadmap</h1>
          <p className="page-description">
            Structured beginner-to-advanced topics, objectives, and hands-on activities for your career goal.
          </p>
        </div>

        <div className="button-row">
          {!isCurrentGoal && (
            <button
              type="button"
              className="secondary-button"
              onClick={handleSetAsGoal}
            >
              Set as Active Career Goal
            </button>
          )}
          {completedCount > 0 && (
            <button
              type="button"
              className="secondary-button"
              onClick={handleResetRoadmap}
            >
              Reset Progress
            </button>
          )}
        </div>
      </div>

      <div className="toolbar-row">
        <div className="filter-pills">
          {CAREER_PATHS.map((career) => (
            <button
              key={career.id}
              type="button"
              className={`filter-pill ${
                activeCareer.id === career.id ? "active" : ""
              }`}
              onClick={() => {
                setSelectedCareerId(career.id);
                setGoalNotice("");
              }}
            >
              {career.title}
            </button>
          ))}
        </div>
      </div>

      {goalNotice && <div className="notice-banner success">{goalNotice}</div>}

      <section className="content-card" style={{ marginBottom: "22px" }}>
        <div className="card-header-row" style={{ marginBottom: "10px" }}>
          <div>
            <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#171717" }}>
              {activeCareer.title} Roadmap
            </h2>
            <p style={{ fontSize: "13px", color: "#525252", marginTop: "4px" }}>
              {activeCareer.summary}
            </p>
          </div>
          {isCurrentGoal && (
            <span className="badge badge-blue">Active Profile Goal</span>
          )}
        </div>

        <div className="progress-info" style={{ marginTop: "16px" }}>
          <span>
            {completedCount} of {totalTopics} topics completed
          </span>
          <strong>{overallPercent}%</strong>
        </div>
        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${overallPercent}%`, background: "#2563eb" }}
          />
        </div>
      </section>

      {LEVELS.map((level) => {
        const topics = activeCareer.roadmap.filter((t) => t.level === level);
        if (topics.length === 0) return null;
        const levelCompleted = topics.filter((t) =>
          completedIds.includes(t.id)
        ).length;

        return (
          <section className="roadmap-level-section" key={level}>
            <div className="roadmap-level-header">
              <h3>{level} Level</h3>
              <span className="badge">
                {levelCompleted} / {topics.length} completed
              </span>
            </div>

            {topics.map((topic) => {
              const isDone = completedIds.includes(topic.id);
              return (
                <div
                  key={topic.id}
                  className={`roadmap-topic-card ${isDone ? "completed" : ""}`}
                >
                  <input
                    type="checkbox"
                    className="roadmap-checkbox"
                    checked={isDone}
                    onChange={() => toggleTopic(topic)}
                    aria-label={`Mark ${topic.title} as completed`}
                  />

                  <div className="roadmap-topic-body">
                    <div className="roadmap-topic-title-row">
                      <h4>{topic.title}</h4>
                      <div className="button-row">
                        <span className="badge">{topic.duration}</span>
                        {isDone && (
                          <span className="badge badge-green">Completed</span>
                        )}
                      </div>
                    </div>

                    <p>
                      <strong>Objective:</strong> {topic.objective}
                    </p>

                    <div className="roadmap-activity">
                      <strong>Recommended Activity:</strong> {topic.activity}
                    </div>
                  </div>
                </div>
              );
            })}
          </section>
        );
      })}
    </div>
  );
}

export default Syllabus;
