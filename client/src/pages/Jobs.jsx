import { useMemo, useState } from "react";
import { CAREER_PATHS, resolveCareerPathByGoal } from "../data/careerData";
import { fetchSimilarJobs } from "../services/api";
import {
  getStoredProfile,
  logActivity,
  saveStoredProfile,
} from "../services/storage";

function Jobs({ onNavigate }) {
  const initialProfile = useMemo(() => getStoredProfile(), []);
  const initialCareer = useMemo(
    () => resolveCareerPathByGoal(initialProfile.careerGoal),
    [initialProfile.careerGoal]
  );

  const [selectedId, setSelectedId] = useState(initialCareer.id);
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [userSkills] = useState(initialProfile.skills || []);
  const [activeGoal, setActiveGoal] = useState(initialProfile.careerGoal || "");
  const [goalNotice, setGoalNotice] = useState("");

  const [similarJobsState, setSimilarJobsState] = useState({
    loading: false,
    error: "",
    careerTitle: "",
    jobs: [],
  });

  const categories = useMemo(() => {
    const unique = Array.from(new Set(CAREER_PATHS.map((c) => c.category)));
    return ["All", ...unique];
  }, []);

  const filteredCareers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAREER_PATHS.filter((career) => {
      const categoryMatch =
        activeCategory === "All" || career.category === activeCategory;
      if (!categoryMatch) return false;
      if (!q) return true;
      const allSkills = [
        ...career.skills.beginner,
        ...career.skills.intermediate,
        ...career.skills.advanced,
      ].join(" ");
      return (
        career.title.toLowerCase().includes(q) ||
        career.summary.toLowerCase().includes(q) ||
        allSkills.toLowerCase().includes(q)
      );
    });
  }, [activeCategory, searchQuery]);

  const selectedCareer = useMemo(() => {
    return (
      CAREER_PATHS.find((c) => c.id === selectedId) ||
      filteredCareers[0] ||
      CAREER_PATHS[0]
    );
  }, [selectedId, filteredCareers]);

  const isSkillMatched = (requiredSkill) => {
    const req = requiredSkill.toLowerCase();
    return userSkills.some((userSkill) => {
      const u = userSkill.toLowerCase().trim();
      if (!u) return false;
      return req.includes(u) || u.includes(req.split(" ")[0]);
    });
  };

  const handleSelectCareer = (careerId) => {
    setSelectedId(careerId);
    setGoalNotice("");
    setSimilarJobsState({
      loading: false,
      error: "",
      careerTitle: "",
      jobs: [],
    });
  };

  const handleSetCareerGoal = (career) => {
    const profile = getStoredProfile();
    saveStoredProfile({
      ...profile,
      careerGoal: career.title,
    });
    setActiveGoal(career.title);
    setGoalNotice(`"${career.title}" is now set as your target career goal.`);
    logActivity("career", "Updated target career goal", career.title);
  };

  const handleOpenRoadmap = (career) => {
    const profile = getStoredProfile();
    if (profile.careerGoal !== career.title) {
      saveStoredProfile({
        ...profile,
        careerGoal: career.title,
      });
      setActiveGoal(career.title);
    }
    if (typeof onNavigate === "function") {
      onNavigate("Learning Roadmap");
    }
  };

  const handleLoadSimilarJobs = async (careerTitle) => {
    setSimilarJobsState({
      loading: true,
      error: "",
      careerTitle,
      jobs: [],
    });
    try {
      const data = await fetchSimilarJobs(careerTitle);
      setSimilarJobsState({
        loading: false,
        error: "",
        careerTitle,
        jobs: data.jobs || [],
      });
    } catch (err) {
      setSimilarJobsState({
        loading: false,
        error: err.message || "Could not load related job titles.",
        careerTitle,
        jobs: [],
      });
    }
  };

  const allSelectedSkills = [
    ...selectedCareer.skills.beginner,
    ...selectedCareer.skills.intermediate,
    ...selectedCareer.skills.advanced,
  ];
  const matchedCount = allSelectedSkills.filter(isSkillMatched).length;

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CAREER EXPLORATION</p>
          <h1>Career Paths</h1>
          <p className="page-description">
            Explore software and data career tracks, skill tiers, and learning requirements.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => onNavigate && onNavigate("AI Advisor")}
        >
          ✳ Ask AI Advisor
        </button>
      </div>

      <div className="toolbar-row">
        <input
          type="text"
          className="search-input"
          placeholder="Search roles or skills (e.g. React, Docker, SQL)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`filter-pill ${activeCategory === cat ? "active" : ""}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {filteredCareers.length === 0 ? (
        <div className="empty-state-box">
          <h3>No matching career paths</h3>
          <p>Try clearing your search filter or choosing a different category.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setSearchQuery("");
              setActiveCategory("All");
            }}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="cards-grid-3">
          {filteredCareers.map((career) => {
            const isSelected = selectedCareer.id === career.id;
            const isCurrentGoal =
              activeGoal.toLowerCase() === career.title.toLowerCase();

            return (
              <div
                key={career.id}
                role="button"
                tabIndex={0}
                className={`career-option-card ${isSelected ? "selected" : ""}`}
                onClick={() => handleSelectCareer(career.id)}
                onKeyDown={(e) =>
                  e.key === "Enter" && handleSelectCareer(career.id)
                }
              >
                <div className="career-option-header">
                  <div>
                    <span className="badge">{career.category}</span>
                  </div>
                  {isCurrentGoal && (
                    <span className="badge badge-blue">Current Goal</span>
                  )}
                </div>

                <h3>{career.title}</h3>
                <p>{career.summary}</p>

                <div className="tag-list">
                  {career.skills.intermediate.slice(0, 3).map((skill) => (
                    <span className="tag-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontSize: "12px",
                    color: "#737373",
                    marginTop: "auto",
                  }}
                >
                  <span>Timeline: {career.estimatedTimeline}</span>
                  <span style={{ color: "#2563eb", fontWeight: 600 }}>
                    {isSelected ? "Viewing details" : "Explore →"}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {selectedCareer && (
        <section className="content-card career-detail-panel">
          <div className="page-heading" style={{ marginBottom: "20px" }}>
            <div>
              <p className="eyebrow">{selectedCareer.category.toUpperCase()}</p>
              <h2 style={{ fontSize: "24px", fontWeight: 700, color: "#171717" }}>
                {selectedCareer.title}
              </h2>
              <p className="page-description" style={{ marginTop: "6px" }}>
                {selectedCareer.summary}
              </p>
            </div>

            <div className="button-row">
              <button
                type="button"
                className="secondary-button"
                onClick={() => handleSetCareerGoal(selectedCareer)}
              >
                Set as Career Goal
              </button>
              <button
                type="button"
                className="accent-button"
                onClick={() => handleOpenRoadmap(selectedCareer)}
              >
                Open Learning Roadmap →
              </button>
            </div>
          </div>

          {goalNotice && (
            <div className="notice-banner success">{goalNotice}</div>
          )}

          <div className="cards-grid-2" style={{ marginBottom: "20px" }}>
            <div className="skill-tier-box">
              <h4>Learning Requirements</h4>
              <p style={{ fontSize: "13px", color: "#404040", lineHeight: 1.65 }}>
                {selectedCareer.learningRequirements}
              </p>
            </div>

            <div className="skill-tier-box">
              <h4>Profile Skill Match</h4>
              <p style={{ fontSize: "13px", color: "#404040", lineHeight: 1.65 }}>
                You currently match{" "}
                <strong>
                  {matchedCount} of {allSelectedSkills.length}
                </strong>{" "}
                listed skills based on your My Profile skill tags.
                Blue-highlighted tags below indicate skills already in your profile.
              </p>
              <p style={{ fontSize: "12px", color: "#737373", marginTop: "8px" }}>
                Typical preparation timeline: {selectedCareer.estimatedTimeline}
              </p>
            </div>
          </div>

          <div className="skill-tier-grid">
            <div className="skill-tier-box">
              <h4>Beginner Level</h4>
              <div className="tag-list">
                {selectedCareer.skills.beginner.map((skill) => (
                  <span
                    key={skill}
                    className={`tag-chip ${
                      isSkillMatched(skill) ? "matched" : ""
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-tier-box">
              <h4>Intermediate Level</h4>
              <div className="tag-list">
                {selectedCareer.skills.intermediate.map((skill) => (
                  <span
                    key={skill}
                    className={`tag-chip ${
                      isSkillMatched(skill) ? "matched" : ""
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-tier-box">
              <h4>Advanced Level</h4>
              <div className="tag-list">
                {selectedCareer.skills.advanced.map((skill) => (
                  <span
                    key={skill}
                    className={`tag-chip ${
                      isSkillMatched(skill) ? "matched" : ""
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: "22px",
              paddingTop: "18px",
              borderTop: "1px solid #eeeeee",
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                marginBottom: "12px",
              }}
            >
              <div>
                <h3 style={{ fontSize: "14px", fontWeight: 650 }}>
                  Related Job Titles (AI)
                </h3>
                <p style={{ fontSize: "12px", color: "#737373", marginTop: "3px" }}>
                  Discover adjacent roles related to {selectedCareer.title}.
                </p>
              </div>
              <button
                type="button"
                className="secondary-button"
                disabled={similarJobsState.loading}
                onClick={() => handleLoadSimilarJobs(selectedCareer.title)}
              >
                {similarJobsState.loading
                  ? "Fetching with AI..."
                  : "Fetch Related Roles"}
              </button>
            </div>

            {similarJobsState.error && (
              <div className="notice-banner error">{similarJobsState.error}</div>
            )}

            {similarJobsState.jobs.length > 0 &&
              similarJobsState.careerTitle === selectedCareer.title && (
                <div className="tag-list">
                  {similarJobsState.jobs.map((jobTitle) => (
                    <span className="badge badge-blue" key={jobTitle}>
                      {jobTitle}
                    </span>
                  ))}
                </div>
              )}
          </div>
        </section>
      )}
    </div>
  );
}

export default Jobs;
