const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000"
).replace(/\/$/, "");

async function requestJson(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  let response;

  try {
    response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      ...options,
    });
  } catch {
    throw new Error(
      `Cannot connect to backend server at ${API_BASE_URL}. Please ensure the Express server is running.`
    );
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok || (data && data.success === false)) {
    const errorMessage =
      data?.error || `Request failed with status ${response.status}`;
    throw new Error(errorMessage);
  }

  return data;
}

export async function checkBackendHealth() {
  return requestJson("/api/health", { method: "GET" });
}

export async function generateCareerAdvice(payload) {
  return requestJson("/api/analyze", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchSimilarJobs(careerPath) {
  return requestJson("/api/similar-jobs", {
    method: "POST",
    body: JSON.stringify({ careerPath }),
  });
}

export async function sendAdvisorFollowup(payload) {
  return requestJson("/api/advisor-followup", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export { API_BASE_URL };
