import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ProfileModal from "./components/ProfileModal";
import ToastContainer from "./components/ToastContainer";
import AiStudioWidget from "./components/AiStudioWidget";
import WelcomePage from "./pages/WelcomePage";
import CoursesPage from "./pages/CoursesPage";
import PathsPage from "./pages/PathsPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import MyLearningPage from "./pages/MyLearningPage";
import AiStudioPage from "./pages/AiStudioPage";

function AppShell() {
  const { route, pageLeaving, sidebarCollapsed, sidebarMobileOpen } = useApp();

  const shellClasses = [
    "app-shell",
    sidebarCollapsed ? "sidebar-collapsed" : "",
    sidebarMobileOpen ? "sidebar-mobile-open" : ""
  ]
    .filter(Boolean)
    .join(" ");

  const renderPage = () => {
    if (route.page === "courses") return <CoursesPage />;
    if (route.page === "paths") return <PathsPage />;
    if (route.page === "course") return <CourseDetailPage />;
    if (route.page === "my-learning") return <MyLearningPage />;
    if (route.page === "ai-studio") return <AiStudioPage />;
    return <WelcomePage />;
  };

  return (
    <>
      <Navbar />
      <div className={shellClasses}>
        <Sidebar />
        <div className={`app-main ${pageLeaving ? "page-leaving" : ""}`}>{renderPage()}</div>
      </div>
      <ProfileModal />
      <ToastContainer />
      <AiStudioWidget />
    </>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
