export const STORAGE_KEYS = {
  PROFILE: "portfolioProfile",
  ROADMAP: "portfolioRoadmap",
  ASSESSMENTS: "portfolioAssessments",
  PROJECTS: "portfolioProjects",
  CHATS: "portfolioChats",
  ACTIVITY: "portfolioActivity",
  BOOKMARKS: "portfolioResourceBookmarks",
};

export const DEFAULT_PROFILE = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  degree: "MCA",
  college: "",
  graduationYear: "",
  careerGoal: "Full Stack Developer",
  about: "",
  skills: ["JavaScript", "React.js", "Node.js", "Express.js", "MongoDB"],
  resumeName: "",
};

function notifyStorageUpdate() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("portfolio-storage-updated"));
  }
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
  notifyStorageUpdate();
}

export function getStoredProfile() {
  const saved = readJson(STORAGE_KEYS.PROFILE, null);
  if (!saved || typeof saved !== "object") {
    return { ...DEFAULT_PROFILE };
  }
  return {
    ...DEFAULT_PROFILE,
    ...saved,
    skills: Array.isArray(saved.skills)
      ? saved.skills
      : DEFAULT_PROFILE.skills,
  };
}

export function saveStoredProfile(profileData) {
  writeJson(STORAGE_KEYS.PROFILE, profileData);
}

export function calculateProfileCompletion(profile) {
  if (!profile) return 0;
  const fields = [
    profile.fullName || "",
    profile.email || "",
    profile.phone || "",
    profile.location || "",
    profile.college || "",
    profile.graduationYear || "",
    profile.about || "",
    profile.careerGoal || "",
  ];
  const completedFields = fields.filter(
    (field) => String(field).trim() !== ""
  ).length;
  const skillPoints =
    Array.isArray(profile.skills) && profile.skills.length > 0 ? 1 : 0;
  const resumePoints = profile.resumeName ? 1 : 0;

  return Math.round(((completedFields + skillPoints + resumePoints) / 10) * 100);
}

export function getRoadmapProgressMap() {
  const saved = readJson(STORAGE_KEYS.ROADMAP, {});
  return saved && typeof saved === "object" && !Array.isArray(saved)
    ? saved
    : {};
}

export function saveRoadmapProgressMap(map) {
  writeJson(STORAGE_KEYS.ROADMAP, map);
}

export function getAssessmentHistory() {
  const saved = readJson(STORAGE_KEYS.ASSESSMENTS, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveAssessmentResult(result) {
  const existing = getAssessmentHistory();
  const updated = [result, ...existing].slice(0, 50);
  writeJson(STORAGE_KEYS.ASSESSMENTS, updated);
  return updated;
}

export function getProjects() {
  const saved = readJson(STORAGE_KEYS.PROJECTS, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveProjects(projects) {
  writeJson(STORAGE_KEYS.PROJECTS, projects);
}

export function getChatHistory() {
  const saved = readJson(STORAGE_KEYS.CHATS, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveChatHistory(chats) {
  writeJson(STORAGE_KEYS.CHATS, chats);
}

export function upsertChatSession(session) {
  const chats = getChatHistory();
  const index = chats.findIndex((c) => c.id === session.id);
  let updated;
  if (index >= 0) {
    updated = chats.map((c) => (c.id === session.id ? session : c));
  } else {
    updated = [session, ...chats];
  }
  updated.sort(
    (a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)
  );
  saveChatHistory(updated);
  return updated;
}

export function deleteChatSession(sessionId) {
  const chats = getChatHistory().filter((c) => c.id !== sessionId);
  saveChatHistory(chats);
  return chats;
}

export function getActivityLog() {
  const saved = readJson(STORAGE_KEYS.ACTIVITY, []);
  return Array.isArray(saved) ? saved : [];
}

export function logActivity(type, title, detail = "") {
  const existing = getActivityLog();
  const entry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    type,
    title,
    detail,
    timestamp: new Date().toISOString(),
  };
  const updated = [entry, ...existing].slice(0, 20);
  writeJson(STORAGE_KEYS.ACTIVITY, updated);
  return updated;
}

export function getBookmarkedResources() {
  const saved = readJson(STORAGE_KEYS.BOOKMARKS, []);
  return Array.isArray(saved) ? saved : [];
}

export function toggleBookmarkedResource(resourceId) {
  const current = getBookmarkedResources();
  const exists = current.includes(resourceId);
  const updated = exists
    ? current.filter((id) => id !== resourceId)
    : [...current, resourceId];
  writeJson(STORAGE_KEYS.BOOKMARKS, updated);
  return updated;
}
