const path = require("path");
require("dotenv").config({ path: path.join(__dirname, ".env") });

const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const { getAIConfig, generateJson, classifyAIError } = require("./ai");

const app = express();
const PORT = process.env.PORT || 5000;

const NOT_CONFIGURED =
  "AI is not configured. Add CF_ACCOUNT_ID and CF_API_TOKEN to server/.env and restart the server.";

function normalizeStringArray(value) {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => {
      if (typeof item === "string") return item.trim();
      if (item && typeof item === "object") {
        return (
          item.title ||
          item.name ||
          item.label ||
          item.step ||
          item.skill ||
          JSON.stringify(item)
        );
      }
      return String(item || "").trim();
    })
    .filter(Boolean);
}

// Behind a hosting proxy (e.g. Render), set TRUST_PROXY to the number of proxies
// so each visitor is counted by their own IP, not the proxy's.
if (process.env.TRUST_PROXY) {
  app.set("trust proxy", Number(process.env.TRUST_PROXY));
}

// One shared limit for all AI routes, per IP address
const aiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: Number(process.env.AI_RATE_LIMIT) || 20,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many AI requests. Please wait up to 15 minutes and try again.",
  },
});

// Middleware
app.use(cors());
app.use(express.json({ limit: "1mb" }));

// Test & Health routes
app.get("/", (req, res) => {
  res.send("AI Portfolio Analyzer Server Running");
});

app.get("/api/health", (req, res) => {
  const config = getAIConfig();
  res.json({
    success: true,
    status: "ok",
    aiConfigured: Boolean(config),
    provider: config?.provider || null,
    model: config?.model || null,
  });
});

// ==========================================
// API 1: Generate Personalized Career Advice
// ==========================================

app.post("/api/analyze", aiLimiter, async (req, res) => {
  try {
    const { skills, goals, experience, interests, careerGoal } = req.body || {};

    const normalizedSkills = Array.isArray(skills)
      ? skills.map((s) => String(s).trim()).filter(Boolean).join(", ")
      : String(skills || "").trim();
    const normalizedGoals = String(goals || "").trim();
    const normalizedExperience = String(experience || "").trim();
    const normalizedInterests = String(interests || "").trim();
    const normalizedCareerGoal = String(careerGoal || "").trim();

    if (!normalizedSkills || !normalizedGoals) {
      return res.status(400).json({
        success: false,
        error: "Please provide both your technical skills and career goals.",
      });
    }

    if (!getAIConfig()) {
      return res.status(503).json({ success: false, error: NOT_CONFIGURED });
    }

    const prompt = `
You are a senior technical career advisor and portfolio mentor.

Candidate Profile:
- Current Technical Skills: ${normalizedSkills}
- Target Career Role: ${normalizedCareerGoal || "Not specified"}
- Experience Level / Background: ${normalizedExperience || "Not specified"}
- Interests: ${normalizedInterests || "Not specified"}
- Career Goals: ${normalizedGoals}

Analyze the candidate profile carefully and generate practical, structured career advice.

Return ONLY a valid JSON object (no markdown fences) with these exact keys:
{
  "summary": "2-3 sentence personalized career assessment",
  "careerPaths": [
    { "title": "Role title", "fitReason": "Why it fits", "readiness": "High | Medium | Developing" }
  ],
  "missingSkills": [
    { "skill": "Missing skill or gap", "priority": "High | Medium", "reason": "Why it matters for their goal" }
  ],
  "projects": [
    { "title": "Project title", "description": "What to build and why", "technologies": ["Tech 1", "Tech 2"], "difficulty": "Beginner | Intermediate | Advanced" }
  ],
  "learningRoadmap": [
    { "phase": "Beginner | Intermediate | Advanced", "topic": "Topic name", "action": "Concrete learning activity" }
  ],
  "actionableSuggestions": [
    "Specific, practical next step to improve career readiness"
  ],
  "resources": [
    { "title": "Resource name", "topic": "Related skill", "type": "Documentation | Course | Practice" }
  ]
}
`;

    const parsed = await generateJson(prompt);

    const advice = {
      summary:
        typeof parsed.summary === "string"
          ? parsed.summary
          : "Personalized career analysis generated.",
      careerPaths: Array.isArray(parsed.careerPaths) ? parsed.careerPaths : [],
      missingSkills: Array.isArray(parsed.missingSkills)
        ? parsed.missingSkills
        : [],
      projects: Array.isArray(parsed.projects) ? parsed.projects : [],
      learningRoadmap: Array.isArray(parsed.learningRoadmap)
        ? parsed.learningRoadmap
        : [],
      actionableSuggestions: normalizeStringArray(parsed.actionableSuggestions),
      resources: Array.isArray(parsed.resources) ? parsed.resources : [],
    };

    console.log("Career advice generated");

    res.json({
      success: true,
      advice,
    });
  } catch (error) {
    console.error("Career Advice API Error:", error);
    const { statusCode, message } = classifyAIError(
      error,
      "Failed to generate career advice. Please try again."
    );

    res.status(statusCode).json({
      success: false,
      error: message,
    });
  }
});

// ==========================================
// API 2: Generate Similar Job Titles
// ==========================================

app.post("/api/similar-jobs", aiLimiter, async (req, res) => {
  try {
    const careerPath = String(req.body?.careerPath || "").trim();

    if (!careerPath) {
      return res.status(400).json({
        success: false,
        error: "Please provide a career path.",
      });
    }

    if (!getAIConfig()) {
      return res.status(503).json({ success: false, error: NOT_CONFIGURED });
    }

    const prompt = `
List 5 job titles that are similar or related to this career path: ${careerPath}.
Return only a valid JSON object in this exact format:
{ "jobs": ["Title 1", "Title 2"] }
Do not include Markdown formatting.
`;

    const parsed = await generateJson(prompt);
    // Accept { "jobs": [...] }, another key holding the list, or a bare array
    const jobs = Array.isArray(parsed)
      ? parsed
      : parsed?.jobs || Object.values(parsed || {}).find(Array.isArray);

    if (!Array.isArray(jobs)) {
      throw new Error("The AI model did not return a valid array");
    }

    console.log("Similar jobs generated");

    res.json({
      success: true,
      jobs: jobs.map((j) => String(j).trim()).filter(Boolean),
    });
  } catch (error) {
    console.error("Similar Jobs API Error:", error);
    const { statusCode, message } = classifyAIError(
      error,
      "Failed to fetch similar jobs. Please try again."
    );

    res.status(statusCode).json({
      success: false,
      error: message,
    });
  }
});

// ==========================================
// API 3: AI Advisor Follow-Up Conversation
// ==========================================

app.post("/api/advisor-followup", aiLimiter, async (req, res) => {
  try {
    const { question, context, history } = req.body || {};
    const cleanQuestion = String(question || "").trim();

    if (!cleanQuestion) {
      return res.status(400).json({
        success: false,
        error: "Please enter a follow-up question.",
      });
    }

    if (!getAIConfig()) {
      return res.status(503).json({ success: false, error: NOT_CONFIGURED });
    }

    const recentHistory = Array.isArray(history)
      ? history
          .slice(-6)
          .map(
            (m) =>
              `${m.role === "assistant" ? "Advisor" : "User"}: ${String(
                m.content || ""
              ).slice(0, 600)}`
          )
          .join("\n")
      : "";

    const prompt = `
You are an experienced technical career advisor continuing a mentoring session.

User Profile Context:
- Skills: ${context?.skills || "Not specified"}
- Experience: ${context?.experience || "Not specified"}
- Interests: ${context?.interests || "Not specified"}
- Career Goal: ${context?.goals || context?.careerGoal || "Not specified"}

Recent Conversation:
${recentHistory || "None"}

User's Follow-up Question:
${cleanQuestion}

Provide a clear, practical, structured answer in plain text (concise paragraphs and bullet points if helpful, no excessive markdown).
Return ONLY a valid JSON object:
{
  "reply": "Your clear, helpful advice here"
}
`;

    const parsed = await generateJson(prompt);
    const reply =
      typeof parsed.reply === "string"
        ? parsed.reply.trim()
        : "";

    if (!reply) {
      throw new Error("Empty follow-up reply from the AI model");
    }

    res.json({
      success: true,
      reply,
    });
  } catch (error) {
    console.error("Advisor Follow-up API Error:", error);
    const { statusCode, message } = classifyAIError(
      error,
      "Failed to generate follow-up response. Please try again."
    );

    res.status(statusCode).json({
      success: false,
      error: message,
    });
  }
});

// ==========================================
// Start Server
// ==========================================

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
