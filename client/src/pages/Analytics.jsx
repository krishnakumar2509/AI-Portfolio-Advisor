import { useEffect, useState } from "react";
import { resolveCareerPathByGoal } from "../data/careerData";
import {
  calculateProfileCompletion,
  getAssessmentHistory,
  getChatHistory,
  getProjects,
  getRoadmapProgressMap,
  getStoredProfile,
} from "../services/storage";

function buildAnalyticsSnapshot() {
  const profile = getStoredProfile();
  const profileCompletion = calculateProfileCompletion(profile);
  const skills = Array.isArray(profile.skills) ? profile.skills : [];
  const careerPath = resolveCareerPathByGoal(profile.careerGoal);

  const requiredSkills = [
    ...careerPath.skills.beginner,
    ...careerPath.skills.intermediate,
    ...careerPath.skills.advanced,
  ];
  const matchedRequired = requiredSkills.filter((req) =>
    skills.some((s) => {
      const u = s.toLowerCase().trim();
      const r = req.toLowerCase();
      return u && (r.includes(u) || u.includes(r.split(" ")[0]));
    })
  );

  const assessments = getAssessmentHistory();
  const avgAssessmentScore =
    assessments.length > 0
      ? Math.round(
          assessments.reduce((acc, a) => acc + (a.percentage || 0), 0) /
            assessments.length
        )
      : null;

  const latestAssessmentBySkill = {};
  for (const item of assessments) {
    if (!latestAssessmentBySkill[item.skill]) {
      latestAssessmentBySkill[item.skill] = item;
    }
  }
  const assessmentSkillRows = Object.values(latestAssessmentBySkill);

  const roadmapMap = getRoadmapProgressMap();
  const completedIds = Array.isArray(roadmapMap[careerPath.id])
    ? roadmapMap[careerPath.id]
    : [];
  const roadmapTotal = careerPath.roadmap.length;
  const roadmapCompleted = careerPath.roadmap.filter((t) =>
    completedIds.includes(t.id)
  ).length;
  const roadmapPercent =
    roadmapTotal > 0 ? Math.round((roadmapCompleted / roadmapTotal) * 100) : 0;

  const levelBreakdown = ["Beginner", "Intermediate", "Advanced"].map(
    (level) => {
      const items = careerPath.roadmap.filter((t) => t.level === level);
      const done = items.filter((t) => completedIds.includes(t.id)).length;
      const pct = items.length > 0 ? Math.round((done / items.length) * 100) : 0;
      return { level, total: items.length, done, pct };
    }
  );

  const projects = getProjects();
  const projectCounts = {
    Completed: projects.filter((p) => p.status === "Completed").length,
    "In Progress": projects.filter((p) => p.status === "In Progress").length,
    Planned: projects.filter((p) => p.status === "Planned").length,
  };

  const techCountsMap = {};
  projects.forEach((p) => {
    (p.technologies || []).forEach((tech) => {
      const key = tech.trim();
      if (key) techCountsMap[key] = (techCountsMap[key] || 0) + 1;
    });
  });
  const topTechnologies = Object.entries(techCountsMap)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const chats = getChatHistory();

  return {
    profile,
    profileCompletion,
    skills,
    careerPath,
    requiredSkillsCount: requiredSkills.length,
    matchedRequiredCount: matchedRequired.length,
    assessments,
    avgAssessmentScore,
    assessmentSkillRows,
    roadmapTotal,
    roadmapCompleted,
    roadmapPercent,
    levelBreakdown,
    projects,
    projectCounts,
    topTechnologies,
    chatsCount: chats.length,
  };
}

function ProjectDonut({ counts, total }) {
  const size = 132;
  const stroke = 16;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  const segments = [
    { label: "Completed", value: counts.Completed, color: "#171717" },
    { label: "In Progress", value: counts["In Progress"], color: "#2563eb" },
    { label: "Planned", value: counts.Planned, color: "#a3a3a3" },
  ];

  let accumulatedOffset = 0;

  return (
    <div className="donut-wrap">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#ececec"
          strokeWidth={stroke}
        />
        {total > 0 &&
          segments.map((seg) => {
            if (seg.value === 0) return null;
            const dash = (seg.value / total) * circumference;
            const dashOffset = -accumulatedOffset;
            accumulatedOffset += dash;
            return (
              <circle
                key={seg.label}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={stroke}
                strokeDasharray={`${dash} ${circumference - dash}`}
                strokeDashoffset={dashOffset}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            );
          })}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="20"
          fontWeight="700"
          fill="#171717"
        >
          {total}
        </text>
      </svg>

      <div className="donut-legend">
        {segments.map((seg) => (
          <div className="legend-item" key={seg.label}>
            <span
              className="legend-dot"
              style={{ background: seg.color }}
            />
            <span>
              {seg.label}: <strong>{seg.value}</strong>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function Analytics({ onNavigate }) {
  const [data, setData] = useState(() => buildAnalyticsSnapshot());

  useEffect(() => {
    const sync = () => setData(buildAnalyticsSnapshot());
    window.addEventListener("portfolio-storage-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("portfolio-storage-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const skillCoveragePercent =
    data.requiredSkillsCount > 0
      ? Math.round(
          (data.matchedRequiredCount / data.requiredSkillsCount) * 100
        )
      : 0;

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">REAL PROGRESS METRICS</p>
          <h1>Analytics</h1>
          <p className="page-description">
            Live career readiness analytics computed directly from your profile, assessments, roadmap, and projects.
          </p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Profile Completion</p>
          <h2>{data.profileCompletion}%</h2>
          <span>Based on saved profile fields</span>
        </div>

        <div className="stat-card">
          <p>Skills Identified</p>
          <h2>{String(data.skills.length).padStart(2, "0")}</h2>
          <span>
            {data.matchedRequiredCount}/{data.requiredSkillsCount} matched for{" "}
            {data.careerPath.title}
          </span>
        </div>

        <div className="stat-card">
          <p>Assessment Average</p>
          <h2>
            {data.avgAssessmentScore !== null
              ? `${data.avgAssessmentScore}%`
              : "—"}
          </h2>
          <span>
            {data.assessments.length > 0
              ? `Across ${data.assessments.length} attempt(s)`
              : "No assessments taken yet"}
          </span>
        </div>

        <div className="stat-card">
          <p>Roadmap Progress</p>
          <h2>{data.roadmapPercent}%</h2>
          <span>
            {data.roadmapCompleted}/{data.roadmapTotal} topics completed
          </span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Learning Roadmap Breakdown */}
        <section className="content-card">
          <div className="section-title">
            <h3>Roadmap Completion ({data.careerPath.title})</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={() => onNavigate && onNavigate("Learning Roadmap")}
              onKeyDown={(e) =>
                e.key === "Enter" && onNavigate && onNavigate("Learning Roadmap")
              }
            >
              OPEN ROADMAP
            </span>
          </div>

          <div className="bar-chart-list">
            {data.levelBreakdown.map((row) => (
              <div key={row.level}>
                <div className="bar-row-header">
                  <span>{row.level}</span>
                  <strong>
                    {row.done}/{row.total} ({row.pct}%)
                  </strong>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill-blue"
                    style={{ width: `${row.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: "22px", paddingTop: "16px", borderTop: "1px solid #eeeeee" }}>
            <div className="bar-row-header">
              <span>Target Career Skill Coverage</span>
              <strong>
                {data.matchedRequiredCount}/{data.requiredSkillsCount} ({skillCoveragePercent}%)
              </strong>
            </div>
            <div className="bar-track">
              <div
                className="bar-fill-dark"
                style={{ width: `${skillCoveragePercent}%` }}
              />
            </div>
          </div>
        </section>

        {/* Assessment Performance */}
        <section className="content-card">
          <div className="section-title">
            <h3>Assessment Performance by Skill</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={() => onNavigate && onNavigate("Assessment")}
              onKeyDown={(e) =>
                e.key === "Enter" && onNavigate && onNavigate("Assessment")
              }
            >
              TAKE QUIZ
            </span>
          </div>

          {data.assessmentSkillRows.length === 0 ? (
            <div className="empty-state-box" style={{ padding: "28px 18px" }}>
              <h3>No assessment scores yet</h3>
              <p>
                Complete at least one technical quiz in Skill Assessment to view real performance metrics here.
              </p>
              <button
                type="button"
                className="secondary-button"
                onClick={() => onNavigate && onNavigate("Assessment")}
              >
                Start Skill Assessment
              </button>
            </div>
          ) : (
            <div className="bar-chart-list">
              {data.assessmentSkillRows.map((row) => (
                <div key={row.skill}>
                  <div className="bar-row-header">
                    <span>
                      {row.skill} ({row.level})
                    </span>
                    <strong>
                      {row.score}/{row.total} ({row.percentage}%)
                    </strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill-blue"
                      style={{ width: `${row.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="dashboard-grid">
        {/* Project Statistics */}
        <section className="content-card">
          <div className="section-title">
            <h3>Project Portfolio Breakdown</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={() => onNavigate && onNavigate("Projects")}
              onKeyDown={(e) =>
                e.key === "Enter" && onNavigate && onNavigate("Projects")
              }
            >
              MANAGE PROJECTS
            </span>
          </div>

          {data.projects.length === 0 ? (
            <div className="empty-state-box" style={{ padding: "28px 18px" }}>
              <h3>No projects tracked yet</h3>
              <p>
                Add projects in the Projects module to track completion status and technology distribution.
              </p>
              <button
                type="button"
                className="secondary-button"
                onClick={() => onNavigate && onNavigate("Projects")}
              >
                Add Project
              </button>
            </div>
          ) : (
            <div className="stack-gap">
              <ProjectDonut
                counts={data.projectCounts}
                total={data.projects.length}
              />

              {data.topTechnologies.length > 0 && (
                <div style={{ paddingTop: "12px", borderTop: "1px solid #eeeeee" }}>
                  <p
                    style={{
                      fontSize: "12px",
                      fontWeight: 600,
                      color: "#525252",
                      marginBottom: "10px",
                    }}
                  >
                    Most Used Technologies
                  </p>
                  <div className="tag-list">
                    {data.topTechnologies.map(([tech, count]) => (
                      <span className="tag-chip" key={tech}>
                        {tech} ({count})
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Profile & AI Consultation Summary */}
        <section className="content-card">
          <div className="section-title">
            <h3>Profile & Advisor Summary</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={() => onNavigate && onNavigate("My Profile")}
              onKeyDown={(e) =>
                e.key === "Enter" && onNavigate && onNavigate("My Profile")
              }
            >
              EDIT PROFILE
            </span>
          </div>

          <div className="stack-gap">
            <div className="advisor-item-card" style={{ marginBottom: 0 }}>
              <div className="card-header-row">
                <strong>Identified Skills ({data.skills.length})</strong>
              </div>
              {data.skills.length > 0 ? (
                <div className="tag-list" style={{ marginTop: "10px" }}>
                  {data.skills.map((skill) => (
                    <span className="tag-chip" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p>No skills added to your profile yet.</p>
              )}
            </div>

            <div className="advisor-item-card" style={{ marginBottom: 0 }}>
              <div className="card-header-row">
                <strong>Saved AI Advisor Consultations</strong>
                <span className="badge badge-blue">{data.chatsCount}</span>
              </div>
              <p>
                {data.chatsCount > 0
                  ? `You have ${data.chatsCount} saved AI consultation(s) available in Chat History.`
                  : "Run an AI Advisor analysis to save personalized career recommendations."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Analytics;
