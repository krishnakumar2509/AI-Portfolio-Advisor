import { useEffect, useState } from "react";
import { getStoredProfile } from "../services/storage";

const menuItems = [
  {
    section: "WORKSPACE",
    items: [
      { name: "Dashboard", icon: "◫" },
      { name: "My Profile", icon: "○" },
      { name: "AI Advisor", icon: "✳" },
      { name: "Career Paths", icon: "▤" },
    ],
  },
  {
    section: "DEVELOPMENT",
    items: [
      { name: "Assessment", icon: "☷" },
      { name: "Learning Roadmap", icon: "↗" },
      { name: "Projects", icon: "▣" },
      { name: "Resources", icon: "▤" },
    ],
  },
  {
    section: "INSIGHTS",
    items: [
      { name: "Analytics", icon: "▥" },
      { name: "Chat History", icon: "◷" },
    ],
  },
];

function Sidebar({ activePage, setActivePage }) {
  const [profile, setProfile] = useState(() => getStoredProfile());

  useEffect(() => {
    const sync = () => setProfile(getStoredProfile());
    window.addEventListener("portfolio-storage-updated", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("portfolio-storage-updated", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const displayName = profile.fullName?.trim() || "My Account";
  const displayRole = profile.careerGoal?.trim() || "Career Explorer";
  const avatarLetter = profile.fullName?.trim()
    ? profile.fullName.trim().charAt(0).toUpperCase()
    : "K";

  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">C</div>
        <span>Career Advisor</span>
      </div>

      <div className="sidebar-menu">
        {menuItems.map((section) => (
          <div className="menu-section" key={section.section}>
            <p className="menu-heading">{section.section}</p>

            {section.items.map((item) => (
              <button
                key={item.name}
                type="button"
                title={item.name}
                className={`menu-item ${
                  activePage === item.name ? "active" : ""
                }`}
                onClick={() => setActivePage(item.name)}
              >
                <span className="menu-icon">{item.icon}</span>
                <span>{item.name}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="sidebar-footer">
        <div className="profile-avatar">{avatarLetter}</div>
        <div className="sidebar-user-meta">
          <p className="user-name">{displayName}</p>
          <p className="user-role">{displayRole}</p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
