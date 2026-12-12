import { useMemo, useState } from "react";
import { getProjects, logActivity, saveProjects } from "../services/storage";

const EMPTY_FORM = {
  name: "",
  description: "",
  technologies: "",
  status: "In Progress",
  githubUrl: "",
  demoUrl: "",
};

const STATUS_BADGE = {
  Completed: "badge-green",
  "In Progress": "badge-blue",
  Planned: "badge-amber",
};

function isValidOptionalUrl(value) {
  if (!value.trim()) return true;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

function Projects() {
  const [projects, setProjects] = useState(() => getProjects());
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [formError, setFormError] = useState("");
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const allTechnologies = useMemo(() => {
    const set = new Set();
    projects.forEach((p) => {
      (p.technologies || []).forEach((tech) => set.add(tech));
    });
    return ["All", ...Array.from(set).sort((a, b) => a.localeCompare(b))];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const statusOk =
        selectedStatus === "All" || project.status === selectedStatus;
      const techOk =
        selectedTech === "All" ||
        (project.technologies || []).some(
          (t) => t.toLowerCase() === selectedTech.toLowerCase()
        );
      if (!statusOk || !techOk) return false;
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.technologies || []).join(" ").toLowerCase().includes(q)
      );
    });
  }, [projects, selectedStatus, selectedTech, searchQuery]);

  const openAddForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
    setFormOpen(true);
  };

  const openEditForm = (project) => {
    setEditingId(project.id);
    setForm({
      name: project.name,
      description: project.description,
      technologies: (project.technologies || []).join(", "),
      status: project.status || "In Progress",
      githubUrl: project.githubUrl || "",
      demoUrl: project.demoUrl || "",
    });
    setFormError("");
    setFormOpen(true);
  };

  const handleCancel = () => {
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = form.name.trim();
    const description = form.description.trim();
    const technologies = form.technologies
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    if (!name || !description) {
      setFormError("Project name and description are required.");
      return;
    }

    if (technologies.length === 0) {
      setFormError("Please enter at least one technology (comma-separated).");
      return;
    }

    if (
      !isValidOptionalUrl(form.githubUrl) ||
      !isValidOptionalUrl(form.demoUrl)
    ) {
      setFormError(
        "GitHub and Demo links must be valid URLs starting with http:// or https://."
      );
      return;
    }

    const now = new Date().toISOString();
    let updated;

    if (editingId) {
      updated = projects.map((item) =>
        item.id === editingId
          ? {
              ...item,
              name,
              description,
              technologies,
              status: form.status,
              githubUrl: form.githubUrl.trim(),
              demoUrl: form.demoUrl.trim(),
              updatedAt: now,
            }
          : item
      );
      logActivity("project", `Updated project: ${name}`, form.status);
    } else {
      const newProject = {
        id: `proj-${Date.now()}`,
        name,
        description,
        technologies,
        status: form.status,
        githubUrl: form.githubUrl.trim(),
        demoUrl: form.demoUrl.trim(),
        createdAt: now,
        updatedAt: now,
      };
      updated = [newProject, ...projects];
      logActivity("project", `Added project: ${name}`, technologies.join(", "));
    }

    setProjects(updated);
    saveProjects(updated);
    handleCancel();
  };

  const handleDelete = (project) => {
    const updated = projects.filter((p) => p.id !== project.id);
    setProjects(updated);
    saveProjects(updated);
    if (selectedTech !== "All") {
      const stillExists = updated.some((p) =>
        (p.technologies || []).includes(selectedTech)
      );
      if (!stillExists) setSelectedTech("All");
    }
    logActivity("project", `Removed project: ${project.name}`, "");
  };

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">PORTFOLIO BUILDER</p>
          <h1>Projects</h1>
          <p className="page-description">
            Track, categorize, and showcase your practical engineering projects.
          </p>
        </div>

        <button
          type="button"
          className="primary-button"
          onClick={openAddForm}
        >
          + Add Project
        </button>
      </div>

      {formOpen && (
        <section className="content-card" style={{ marginBottom: "24px" }}>
          <div className="section-title" style={{ marginBottom: "18px" }}>
            <h3>{editingId ? "Edit Project" : "Add New Project"}</h3>
          </div>

          <form onSubmit={handleSubmit} className="stack-gap">
            <div className="module-form-grid">
              <div className="module-field">
                <label htmlFor="proj-name">Project Name *</label>
                <input
                  id="proj-name"
                  value={form.name}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, name: e.target.value }))
                  }
                  placeholder="e.g. AI Portfolio Advisor"
                />
              </div>

              <div className="module-field">
                <label htmlFor="proj-status">Project Status</label>
                <select
                  id="proj-status"
                  value={form.status}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, status: e.target.value }))
                  }
                >
                  <option value="Planned">Planned</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div className="module-field full-width">
                <label htmlFor="proj-desc">Description *</label>
                <textarea
                  id="proj-desc"
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                  placeholder="Summarize the problem solved, key features, and your role..."
                />
              </div>

              <div className="module-field full-width">
                <label htmlFor="proj-tech">
                  Technologies Used (comma-separated) *
                </label>
                <input
                  id="proj-tech"
                  value={form.technologies}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      technologies: e.target.value,
                    }))
                  }
                  placeholder="e.g. React, Node.js, Express, MongoDB"
                />
              </div>

              <div className="module-field">
                <label htmlFor="proj-github">GitHub Repository URL</label>
                <input
                  id="proj-github"
                  type="url"
                  value={form.githubUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, githubUrl: e.target.value }))
                  }
                  placeholder="https://github.com/username/repo"
                />
              </div>

              <div className="module-field">
                <label htmlFor="proj-demo">Live Demo URL</label>
                <input
                  id="proj-demo"
                  type="url"
                  value={form.demoUrl}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, demoUrl: e.target.value }))
                  }
                  placeholder="https://your-demo-app.example.com"
                />
              </div>
            </div>

            {formError && (
              <div className="notice-banner error" style={{ marginBottom: 0 }}>
                {formError}
              </div>
            )}

            <div className="button-row" style={{ justifyContent: "flex-end" }}>
              <button
                type="button"
                className="secondary-button"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button type="submit" className="primary-button">
                {editingId ? "Update Project" : "Save Project"}
              </button>
            </div>
          </form>
        </section>
      )}

      {projects.length > 0 && (
        <div className="toolbar-row">
          <input
            type="text"
            className="search-input"
            placeholder="Search projects or technologies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <div className="filter-pills">
            {["All", "Planned", "In Progress", "Completed"].map((st) => (
              <button
                key={st}
                type="button"
                className={`filter-pill ${
                  selectedStatus === st ? "active" : ""
                }`}
                onClick={() => setSelectedStatus(st)}
              >
                {st}
              </button>
            ))}
          </div>
        </div>
      )}

      {allTechnologies.length > 1 && (
        <div className="filter-pills" style={{ marginBottom: "20px" }}>
          {allTechnologies.map((tech) => (
            <button
              key={tech}
              type="button"
              className={`filter-pill ${selectedTech === tech ? "active" : ""}`}
              onClick={() => setSelectedTech(tech)}
            >
              {tech === "All" ? "All Technologies" : tech}
            </button>
          ))}
        </div>
      )}

      {projects.length === 0 ? (
        <div className="empty-state-box">
          <h3>No projects added yet</h3>
          <p>
            Start building your portfolio by adding your coursework, personal builds, or open-source contributions.
          </p>
          <button
            type="button"
            className="primary-button"
            onClick={openAddForm}
          >
            + Add Your First Project
          </button>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="empty-state-box">
          <h3>No projects match these filters</h3>
          <p>Try adjusting your technology tag, status, or search text.</p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setSelectedTech("All");
              setSelectedStatus("All");
              setSearchQuery("");
            }}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="cards-grid-3">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <div>
                <div className="card-header-row" style={{ marginBottom: "10px" }}>
                  <h3>{project.name}</h3>
                  <span
                    className={`badge ${
                      STATUS_BADGE[project.status] || "badge"
                    }`}
                  >
                    {project.status}
                  </span>
                </div>

                <p style={{ marginBottom: "14px" }}>{project.description}</p>

                <div className="tag-list">
                  {(project.technologies || []).map((tech) => (
                    <span className="tag-chip" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  paddingTop: "12px",
                  borderTop: "1px solid #eeeeee",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "10px",
                }}
              >
                <div className="button-row">
                  {project.githubUrl && (
                    <a
                      className="external-link"
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub ↗
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      className="external-link"
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Live Demo ↗
                    </a>
                  )}
                </div>

                <div className="button-row">
                  <button
                    type="button"
                    className="secondary-button"
                    style={{ padding: "6px 11px", fontSize: "12px" }}
                    onClick={() => openEditForm(project)}
                  >
                    Edit
                  </button>
                  <button
                    type="button"
                    className="danger-button"
                    style={{ padding: "6px 11px", fontSize: "12px" }}
                    onClick={() => handleDelete(project)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

export default Projects;
