import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `rounded-xl px-3 py-2 text-sm font-semibold transition ${
          isActive ? "bg-slate-800 text-white" : "text-slate-300 hover:bg-slate-900 hover:text-white"
        }`
      }
    >
      {children}
    </NavLink>
  );
}

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const roleString = typeof user?.role === "string" ? user.role : "";
  const isAdmin = roleString.includes("ROLE_ADMIN") || roleString.includes("ADMIN");

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link to="/" className="flex items-center gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-sm font-black shadow-soft">
            CP
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold">Coding Platform</div>
            <div className="text-xs text-slate-400">Practice • Submit • Improve</div>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          {isAuthenticated ? (
            <>
              <NavItem to="/dashboard">Dashboard</NavItem>
              <NavItem to="/problems">Problems</NavItem>
              <NavItem to="/leaderboard">Leaderboard</NavItem>
              {isAdmin ? <NavItem to="/admin">Admin</NavItem> : null}
            </>
          ) : (
            <>
              <NavItem to="/login">Login</NavItem>
              <NavItem to="/register">Register</NavItem>
            </>
          )}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <div className="hidden items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/50 px-3 py-2 md:flex">
                <div className="h-2 w-2 rounded-full bg-emerald-400" />
                <div className="text-xs text-slate-300">
                  Signed in as <span className="font-semibold text-slate-100">{user?.username}</span>
                </div>
              </div>
              <button className="btn-secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}

