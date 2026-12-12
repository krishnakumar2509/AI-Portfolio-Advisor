import { useEffect, useState } from "react";
import { resolveCareerPathByGoal } from "../data/careerData";
import {
  calculateProfileCompletion,
  getActivityLog,
  getAssessmentHistory,
  getProjects,
  getRoadmapProgressMap,
  getStoredProfile,
} from "../services/storage";
import "../App.css";

function getTimeGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function formatActivityTime(isoString) {
  if (!isoString) return "";
  try {
    return new Date(isoString).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
    });
  } catch {
    return "";
  }
}

function Dashboard({ onNavigate }) {
  const [snapshot, setSnapshot] = useState(() => loadSnapshot());

  function loadSnapshot() {
    const profile = getStoredProfile();
    const completion = calculateProfileCompletion(profile);
    const projects = getProjects();
    const completedProjects = projects.filter(
      (p) => p.status === "Completed"
    ).length;
    const careerPath = resolveCareerPathByGoal(profile.careerGoal);
    const roadmapMap = getRoadmapProgressMap();
    const completedTopics = Array.isArray(roadmapMap[careerPath.id])
      ? roadmapMap[careerPath.id]
      : [];
    const roadmapTotal = careerPath.roadmap.length || 1;
    const roadmapPercent = Math.round(
      (completedTopics.length / roadmapTotal) * 100
    );
    const assessments = getAssessmentHistory();
    const activity = getActivityLog();

    return {
      profile,
      completion,
      skillsCount: Array.isArray(profile.skills) ? profile.skills.length : 0,
      projectsTotal: projects.length,
      completedProjects,
      careerPath,
      roadmapPercent,
      completedTopicsCount: completedTopics.length,
      roadmapTotal,
      assessmentsCount: assessments.length,
      activity,
    };
  }

  useEffect(() => {
    const refresh = () => setSnapshot(loadSnapshot());
    window.addEventListener("portfolio-storage-updated", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("portfolio-storage-updated", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  const navigate = (page) => {
    if (typeof onNavigate === "function") {
      onNavigate(page);
    }
  };

  const recommendations = [
    snapshot.completion < 80
      ? {
          title: "Complete your career profile",
          detail: `Currently at ${snapshot.completion}% completion — add education and bio for tailored AI advice.`,
          page: "My Profile",
        }
      : {
          title: "Review your target career path",
          detail: `Compare your ${snapshot.skillsCount} skills with ${snapshot.careerPath.title} requirements.`,
          page: "Career Paths",
        },
    snapshot.projectsTotal === 0
      ? {
          title: "Add your first portfolio project",
          detail: "Showcase practical applications with technologies and links.",
          page: "Projects",
        }
      : {
          title: "Expand your project portfolio",
          detail: `${snapshot.completedProjects} completed out of ${snapshot.projectsTotal} tracked projects.`,
          page: "Projects",
        },
    snapshot.assessmentsCount === 0
      ? {
          title: "Complete a skill assessment",
          detail: "Identify strengths and areas that need improvement.",
          page: "Assessment",
        }
      : {
          title: "Continue your learning roadmap",
          detail: `${snapshot.completedTopicsCount} of ${snapshot.roadmapTotal} topics completed for ${snapshot.careerPath.title}.`,
          page: "Learning Roadmap",
        },
  ];

  const greetingName = snapshot.profile.fullName?.trim()
    ? `${getTimeGreeting()}, ${snapshot.profile.fullName.trim().split(" ")[0]}`
    : getTimeGreeting();

  return (
    <div className="dashboard">
      <div className="page-heading">
        <div>
          <p className="eyebrow">OVERVIEW</p>
          <h1>{greetingName}</h1>
          <p className="page-description">
            Track your progress and take the next step in your career.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() => navigate("AI Advisor")}
        >
          ✳ Get Career Advice
        </button>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <p>Profile Readiness</p>
          <h2>{snapshot.completion}%</h2>
          <span>Career profile completion</span>
        </div>

        <div className="stat-card">
          <p>Skills Identified</p>
          <h2>{String(snapshot.skillsCount).padStart(2, "0")}</h2>
          <span>Across your profile</span>
        </div>

        <div className="stat-card">
          <p>Projects Completed</p>
          <h2>{String(snapshot.completedProjects).padStart(2, "0")}</h2>
          <span>
            {snapshot.projectsTotal > 0
              ? `${snapshot.projectsTotal} total in portfolio`
              : "Add projects in Projects"}
          </span>
        </div>

        <div className="stat-card">
          <p>Learning Progress</p>
          <h2>{snapshot.roadmapPercent}%</h2>
          <span>Roadmap completion</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="content-card career-card">
          <div className="section-title">
            <h3>Current Career Goal</h3>
            <span
              role="button"
              tabIndex={0}
              onClick={() => navigate("My Profile")}
              onKeyDown={(e) => e.key === "Enter" && navigate("My Profile")}
            >
              EDIT
            </span>
          </div>

          <h2>{snapshot.profile.careerGoal || snapshot.careerPath.title}</h2>

          <p>{snapshot.careerPath.summary}</p>

          <div className="progress-info">
            <span>Overall progress</span>
            <strong>{snapshot.roadmapPercent}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${snapshot.roadmapPercent}%` }}
            ></div>
          </div>

          <button
            type="button"
            className="text-button"
            onClick={() => navigate("Learning Roadmap")}
          >
            View learning roadmap →
          </button>
        </section>

        <section className="content-card">
          <div className="section-title">
            <h3>Recommended Next Steps</h3>
          </div>

          {recommendations.map((rec, index) => (
            <div
              className="recommendation recommendation-clickable"
              key={rec.title}
              onClick={() => navigate(rec.page)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigate(rec.page)}
            >
              <div>
                <strong>{rec.title}</strong>
                <p>{rec.detail}</p>
              </div>
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
          ))}
        </section>
      </div>

      <section className="content-card activity-card">
        <div className="section-title">
          <h3>Recent Activity</h3>
          <span
            role="button"
            tabIndex={0}
            onClick={() => navigate("Analytics")}
            onKeyDown={(e) => e.key === "Enter" && navigate("Analytics")}
          >
            VIEW ALL
          </span>
        </div>

        {snapshot.activity.length === 0 ? (
          <p className="empty-activity">
            Your recent learning activities will appear here.
          </p>
        ) : (
          <div className="activity-list">
            {snapshot.activity.slice(0, 5).map((item) => (
              <div className="recommendation" key={item.id}>
                <div>
                  <strong>{item.title}</strong>
                  {item.detail && <p>{item.detail}</p>}
                </div>
                <span>{formatActivityTime(item.timestamp)}</span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default Dashboard;
