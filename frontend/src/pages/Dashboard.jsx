import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const roleString = typeof user?.role === "string" ? user.role : "";
  const isAdmin = roleString.includes("ROLE_ADMIN") || roleString.includes("ADMIN");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="text-xs font-semibold text-slate-400">Dashboard</div>
          <h1 className="mt-2 text-2xl font-black tracking-tight">
            Welcome, <span className="text-indigo-300">{user?.username}</span>
          </h1>
          <p className="mt-3 text-sm leading-6 text-slate-300">
            {isAdmin
              ? "Manage the platform as admin, or solve problems like a regular participant."
              : "Pick a problem, write a solution, and submit it to the online judge. Track your progress on the leaderboard."}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link className="btn-primary" to="/problems">
              Browse problems
            </Link>
            <Link className="btn-secondary" to="/leaderboard">
              View leaderboard
            </Link>
            {isAdmin ? (
              <Link className="btn-secondary" to="/admin">
                Admin panel
              </Link>
            ) : null}
          </div>
        </div>

        <div className="card p-6">
          <div className="text-sm font-semibold text-slate-200">Quick tips</div>
          <ul className="mt-3 space-y-2 text-sm text-slate-300">
            <li className="flex gap-2">
              <span className="text-indigo-300">•</span> Start with Easy problems to build momentum.
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-300">•</span> Match output exactly (trimmed compare is used).
            </li>
            <li className="flex gap-2">
              <span className="text-indigo-300">•</span> Hidden test cases won’t reveal input/expected values.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

