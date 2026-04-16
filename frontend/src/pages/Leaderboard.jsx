import { useEffect, useState } from "react";
import api from "../api/axiosConfig";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Leaderboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadLeaderboard() {
      setLoading(true);
      setError("");
      try {
        const response = await api.get("/api/leaderboard");
        if (!active) return;
        setItems(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        const msg =
          err?.response?.data?.message || err?.response?.data?.error || err?.message || "Failed to load leaderboard.";
        if (active) setError(msg);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadLeaderboard();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight">Leaderboard</h1>
        <p className="mt-2 text-sm text-slate-400">Ranked by accepted submissions.</p>
      </div>

      {loading ? (
        <div className="card p-6">
          <LoadingSpinner label="Loading leaderboard..." />
        </div>
      ) : error ? (
        <div className="card p-6">
          <div className="rounded-xl border border-rose-800/60 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        </div>
      ) : (
        <div className="card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-900/80 text-slate-300">
                <tr>
                  <th className="px-4 py-3 text-left">Rank</th>
                  <th className="px-4 py-3 text-left">User</th>
                  <th className="px-4 py-3 text-left">Accepted</th>
                  <th className="px-4 py-3 text-left">Total Submissions</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr>
                    <td className="px-4 py-6 text-slate-400" colSpan={4}>
                      No submissions yet.
                    </td>
                  </tr>
                ) : (
                  items.map((entry, index) => (
                    <tr key={`${entry.username}-${index}`} className="border-t border-slate-800/80">
                      <td className="px-4 py-3 text-slate-200">{index + 1}</td>
                      <td className="px-4 py-3 font-semibold text-slate-100">{entry.username}</td>
                      <td className="px-4 py-3 text-emerald-300">{entry.acceptedSubmissions ?? 0}</td>
                      <td className="px-4 py-3 text-slate-300">{entry.totalSubmissions ?? 0}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
