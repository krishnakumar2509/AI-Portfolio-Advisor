import { useEffect, useState } from "react";
import { checkBackendHealth } from "../services/api";
import { getStoredProfile } from "../services/storage";

function Topbar({ activePage = "Career Development" }) {
  const [status, setStatus] = useState({
    label: "Checking AI Status...",
    state: "checking",
  });
  const [avatarLetter, setAvatarLetter] = useState(() => {
    const p = getStoredProfile();
    return p.fullName?.trim() ? p.fullName.trim().charAt(0).toUpperCase() : "K";
  });

  useEffect(() => {
    let active = true;
    checkBackendHealth()
      .then((res) => {
        if (!active) return;
        if (res?.aiConfigured) {
          setStatus({ label: "AI Assistant Ready", state: "ready" });
        } else {
          setStatus({ label: "AI Key Needed", state: "warn" });
        }
      })
      .catch(() => {
        if (!active) return;
        setStatus({ label: "Backend Offline", state: "offline" });
      });

    const syncProfile = () => {
      const p = getStoredProfile();
      setAvatarLetter(
        p.fullName?.trim() ? p.fullName.trim().charAt(0).toUpperCase() : "K"
      );
    };
    window.addEventListener("portfolio-storage-updated", syncProfile);
    window.addEventListener("storage", syncProfile);

    return () => {
      active = false;
      window.removeEventListener("portfolio-storage-updated", syncProfile);
      window.removeEventListener("storage", syncProfile);
    };
  }, []);

  return (
    <header className="topbar">
      <div className="breadcrumb">
        Workspace <span>/</span> {activePage}
      </div>

      <div className="topbar-right">
        <span className={`status-indicator status-${status.state}`}></span>
        <span className="status-text">{status.label}</span>
        <div className="topbar-avatar">{avatarLetter}</div>
      </div>
    </header>
  );
}

export default Topbar;
