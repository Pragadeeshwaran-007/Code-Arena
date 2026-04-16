import { Navigate, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Problems from "./pages/Problems";
import ProblemDetails from "./pages/ProblemDetails";
import SubmissionResult from "./pages/SubmissionResult";
import AdminPanel from "./pages/AdminPanel";
import Leaderboard from "./pages/Leaderboard";

function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="card p-8 text-center">
        <div className="text-lg font-bold">Page not found</div>
        <p className="mt-2 text-sm text-slate-400">The page you’re looking for doesn’t exist.</p>
        <div className="mt-6">
          <a className="btn-primary" href="/dashboard">
            Go to dashboard
          </a>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/problems" element={<Problems />} />
          <Route path="/problems/:id" element={<ProblemDetails />} />
          <Route path="/submission-result" element={<SubmissionResult />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Route>

        <Route element={<ProtectedRoute requiredRole="admin" />}>
          <Route path="/admin" element={<AdminPanel />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

