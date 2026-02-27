import { Routes, Route, Navigate } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "./components/ui/toaster";

import BuilderPage from "./BuilderPage";

{/* Public pages handled by Builder */}
<Route path="/" element={<BuilderPage />} />
<Route path="/booking" element={<BuilderPage />} />
<Route path="/psychomotricite" element={<BuilderPage />} />
<Route path="/orthophonie" element={<BuilderPage />} />
<Route path="/psychologie" element={<BuilderPage />} />
<Route path="/practitioners" element={<BuilderPage />} />
<Route path="/contact" element={<BuilderPage />} />
import LoginPage from "./pages/LoginPage";

import { useUserRole } from "./auth/useUserRole";
import AdminPage from "./pages/AdminPage";
import SchedulePage from "./pages/SchedulePage";

export default function App() {
  const { loading, user, role } = useUserRole();

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "white", color: "black", padding: 40 }}>
        Loading…
      </div>
    );
  }

  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path="/login" element={<LoginPage />} />

        <Route
          path="/admin"
          element={user && role === "admin" ? <AdminPage /> : <Navigate to="/login" replace />}
        />

        <Route
          path="/schedule"
          element={
            user && role === "practitioner" ? <SchedulePage /> : <Navigate to="/login" replace />
          }
        />

        {/* Public pages */}
        <Route path="/" element={<HomePage />} />
        <Route path="/booking" element={<BookingPage />} />
        <Route path="/psychomotricite" element={<PsychomotricityPage />} />
        <Route path="/orthophonie" element={<SpeechTherapyPage />} />
        <Route path="/psychologie" element={<PsychologyPage />} />
        <Route path="/practitioners" element={<PractitionersPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Toaster />
    </>
  );
}
