import { Routes, Route, Navigate } from "react-router-dom";
import { Header } from "./components/organism/header/Header";
import { Footer } from "./components/ui/Footer";
import { HomePage } from "./components/pages/admin/HomePage";
import { ProjectsPage } from "./components/pages/admin/ProjectsPage";
import { ProjectDetailPage } from "./components/pages/admin/ProjectDetailPage";
import { HowToHelpPage } from "./components/pages/admin/HowToHelpPage";
import { AdminLoginPage } from "./components/pages/admin/AdminLoginPage";
import { AdminDashboard } from "./components/pages/admin/AdminDashboard";
import { AdminProjectsPage } from "./components/pages/admin/AdminProjectsPage";
import { ProjectFormPage } from "./components/pages/admin/ProjectFormPage";
import { useStore } from "./hooks/useStore";

function App() {
  const {
    projects,
    isAdminLoggedIn,
    isLoaded,
    addProject,
    updateProject,
    deleteProject,
    addDonation,
    loginAdmin,
    logoutAdmin,
    getTotalStats,
  } = useStore();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const stats = { ...getTotalStats(), totalProjects: projects.length };

  return (
    <div className="min-h-screen flex flex-col">
      <Routes>
        <Route
          path="/admin"
          element={
            isAdminLoggedIn ? (
              <>
                <Header isAdmin={true} onLogout={logoutAdmin} />
                <AdminDashboard projects={projects} stats={stats} />
                <Footer />
              </>
            ) : (
              <AdminLoginPage onLogin={loginAdmin} />
            )
          }
        />
        <Route
          path="/admin/projects"
          element={
            isAdminLoggedIn ? (
              <>
                <Header isAdmin={true} onLogout={logoutAdmin} />
                <AdminProjectsPage
                  projects={projects}
                  onDelete={deleteProject}
                />
                <Footer />
              </>
            ) : (
              <Navigate to="/admin" />
            )
          }
        />
        <Route
          path="/admin/projects/new"
          element={
            isAdminLoggedIn ? (
              <>
                <Header isAdmin={true} onLogout={logoutAdmin} />
                <ProjectFormPage
                  projects={projects}
                  onSave={addProject}
                  onUpdate={updateProject}
                />
                <Footer />
              </>
            ) : (
              <Navigate to="/admin" />
            )
          }
        />
        <Route
          path="/admin/projects/:id/edit"
          element={
            isAdminLoggedIn ? (
              <>
                <Header isAdmin={true} onLogout={logoutAdmin} />
                <ProjectFormPage
                  projects={projects}
                  onSave={addProject}
                  onUpdate={updateProject}
                />
                <Footer />
              </>
            ) : (
              <Navigate to="/admin" />
            )
          }
        />
        <Route
          path="/admin/stats"
          element={
            isAdminLoggedIn ? (
              <>
                <Header isAdmin={true} onLogout={logoutAdmin} />
                <AdminDashboard projects={projects} stats={stats} />
                <Footer />
              </>
            ) : (
              <Navigate to="/admin" />
            )
          }
        />

        <Route
          path="/"
          element={
            <>
              <Header isAdmin={false} onLogout={logoutAdmin} />
              <HomePage projects={projects} />
              <Footer />
            </>
          }
        />
        <Route
          path="/projects"
          element={
            <>
              <Header isAdmin={false} onLogout={logoutAdmin} />
              <ProjectsPage projects={projects} />
              <Footer />
            </>
          }
        />
        <Route
          path="/projects/:id"
          element={
            <>
              <Header isAdmin={false} onLogout={logoutAdmin} />
              <ProjectDetailPage projects={projects} onDonate={addDonation} />
              <Footer />
            </>
          }
        />
        <Route
          path="/how-to-help"
          element={
            <>
              <Header isAdmin={false} onLogout={logoutAdmin} />
              <HowToHelpPage />
              <Footer />
            </>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;
