import { useMemo, useState } from "react";
import { LEARNING_RESOURCES, RESOURCE_CATEGORIES } from "../data/resourcesData";
import {
  getBookmarkedResources,
  toggleBookmarkedResource,
} from "../services/storage";

function Resources() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const [bookmarks, setBookmarks] = useState(() => getBookmarkedResources());

  const filteredResources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LEARNING_RESOURCES.filter((res) => {
      if (showSavedOnly && !bookmarks.includes(res.id)) return false;
      if (selectedCategory !== "All" && res.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        res.title.toLowerCase().includes(q) ||
        res.description.toLowerCase().includes(q) ||
        res.category.toLowerCase().includes(q) ||
        res.type.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, searchQuery, showSavedOnly, bookmarks]);

  const handleToggleBookmark = (id) => {
    const updated = toggleBookmarkedResource(id);
    setBookmarks(updated);
  };

  return (
    <div className="module-page">
      <div className="page-heading">
        <div>
          <p className="eyebrow">CURATED LIBRARY</p>
          <h1>Learning Resources</h1>
          <p className="page-description">
            Verified documentation, interactive guides, and career prep references organized by topic.
          </p>
        </div>

        <button
          type="button"
          className={showSavedOnly ? "accent-button" : "secondary-button"}
          onClick={() => setShowSavedOnly((prev) => !prev)}
        >
          {showSavedOnly
            ? `Showing Saved (${bookmarks.length})`
            : `Saved (${bookmarks.length})`}
        </button>
      </div>

      <div className="toolbar-row">
        <input
          type="text"
          className="search-input"
          placeholder="Search resources (e.g. hooks, MongoDB, DSA, Cloudflare AI)..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />

        <div className="filter-pills">
          {RESOURCE_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`filter-pill ${
                selectedCategory === category ? "active" : ""
              }`}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filteredResources.length === 0 ? (
        <div className="empty-state-box">
          <h3>No resources found</h3>
          <p>
            {showSavedOnly
              ? "You have not bookmarked any resources matching this filter yet."
              : "Try a different search keyword or reset the category filter."}
          </p>
          <button
            type="button"
            className="secondary-button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
              setShowSavedOnly(false);
            }}
          >
            Show All Resources
          </button>
        </div>
      ) : (
        <div className="cards-grid-3">
          {filteredResources.map((resource) => {
            const isSaved = bookmarks.includes(resource.id);
            return (
              <article className="resource-card" key={resource.id}>
                <div>
                  <div
                    className="card-header-row"
                    style={{ marginBottom: "10px" }}
                  >
                    <span className="badge badge-blue">
                      {resource.category}
                    </span>
                    <span className="badge">{resource.type}</span>
                  </div>

                  <h3 style={{ marginBottom: "8px" }}>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>

                <div
                  style={{
                    paddingTop: "12px",
                    borderTop: "1px solid #eeeeee",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    gap: "10px",
                  }}
                >
                  <a
                    className="external-link"
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Resource ↗
                  </a>

                  <button
                    type="button"
                    className="secondary-button"
                    style={{ padding: "5px 10px", fontSize: "12px" }}
                    onClick={() => handleToggleBookmark(resource.id)}
                  >
                    {isSaved ? "Saved ✓" : "Save"}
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

export default Resources;
