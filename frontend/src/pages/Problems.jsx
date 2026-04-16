import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axiosConfig";
import LoadingSpinner from "../components/LoadingSpinner";

function difficultyPill(diff) {
  const d = (diff || "").toUpperCase();
  if (d === "EASY") return "border-emerald-800/60 bg-emerald-950/30 text-emerald-200";
  if (d === "MEDIUM") return "border-amber-800/60 bg-amber-950/30 text-amber-200";
  if (d === "HARD") return "border-rose-800/60 bg-rose-950/30 text-rose-200";
  return "border-slate-700 bg-slate-800/60 text-slate-200";
}

export default function Problems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await api.get("/api/problems");
        if (!active) return;
        setItems(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        const msg =
          err?.response?.data?.message || err?.message || "Failed to load problems. Is the backend running?";
        if (active) setError(msg);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const empty = useMemo(() => !loading && !error && items.length === 0, [loading, error, items.length]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tight">Problems</h1>
          <p className="mt-2 text-sm text-slate-400">Choose a problem and submit your solution.</p>
        </div>
      </div>

      {loading ? (
        <div className="card p-6">
          <LoadingSpinner label="Loading problems..." />
        </div>
      ) : error ? (
        <div className="card p-6">
          <div className="rounded-xl border border-rose-800/60 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        </div>
      ) : empty ? (
        <div className="card p-10 text-center">
          <div className="text-lg font-bold">No problems yet</div>
          <p className="mt-2 text-sm text-slate-400">Ask an admin to create the first problem.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {items.map((p) => (
            <Link key={p.id} to={`/problems/${p.id}`} className="card group p-5 transition hover:border-slate-700">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-lg font-extrabold text-slate-100 group-hover:text-white">{p.title}</div>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className={`badge ${difficultyPill(p.difficulty)}`}>{p.difficulty}</span>
                    {(p.tags || "")
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean)
                      .slice(0, 6)
                      .map((t) => (
                        <span key={t} className="badge">
                          {t}
                        </span>
                      ))}
                  </div>
                </div>
                <div className="text-sm font-semibold text-indigo-300 group-hover:text-indigo-200">Solve →</div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

