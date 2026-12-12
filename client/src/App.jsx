import { useState } from "react";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import AIAdvisor from "./pages/AIAdvisor";
import Jobs from "./pages/Jobs";
import SkillAssessment from "./pages/skillAssessment";
import Syllabus from "./pages/Syllabus";
import Projects from "./pages/Projects";
import Resources from "./pages/Resources";
import Analytics from "./pages/Analytics";
import ChatHistory from "./pages/ChatHistory";

import "./App.css";
import "./styles/modules.css";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [loadedAdvisorSession, setLoadedAdvisorSession] = useState(null);

  const handleOpenChatSession = (session) => {
    setLoadedAdvisorSession(session);
    setActivePage("AI Advisor");
  };

  const renderPage = () => {
    switch (activePage) {
      case "Dashboard":
        return <Dashboard onNavigate={setActivePage} />;

      case "My Profile":
        return <Home />;

      case "AI Advisor":
        return (
          <AIAdvisor
            key={loadedAdvisorSession?.id || "advisor-new"}
            loadedSession={loadedAdvisorSession}
            onSessionChange={setLoadedAdvisorSession}
            onNavigate={setActivePage}
          />
        );

      case "Career Paths":
        return <Jobs onNavigate={setActivePage} />;

      case "Assessment":
        return <SkillAssessment onNavigate={setActivePage} />;

      case "Learning Roadmap":
        return <Syllabus />;

      case "Projects":
        return <Projects />;

      case "Resources":
        return <Resources />;

      case "Analytics":
        return <Analytics onNavigate={setActivePage} />;

      case "Chat History":
        return (
          <ChatHistory
            onOpenSession={handleOpenChatSession}
            onNavigate={setActivePage}
          />
        );

      default:
        return <Dashboard onNavigate={setActivePage} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-section">
        <Topbar activePage={activePage} />

        <section className="main-content">
          <div className="dashboard-container">{renderPage()}</div>
        </section>
      </main>
    </div>
  );
}

export default App;
