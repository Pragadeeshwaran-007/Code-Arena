import { useMemo, useState } from "react";
import api from "../api/axiosConfig";
import LoadingSpinner from "../components/LoadingSpinner";

function isTruthyRole(roleStr) {
  const r = typeof roleStr === "string" ? roleStr : "";
  return r.includes("ROLE_ADMIN") || r.includes("ADMIN");
}

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("problem");

  const [creating, setCreating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [problemId, setProblemId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [difficulty, setDifficulty] = useState("EASY");
  const [tags, setTags] = useState("");

  const [tcProblemId, setTcProblemId] = useState("");
  const [inputData, setInputData] = useState("");
  const [expectedOutput, setExpectedOutput] = useState("");
  const [isHidden, setIsHidden] = useState(false);

  const diffOptions = useMemo(() => ["EASY", "MEDIUM", "HARD"], []);

  async function createProblem(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setCreating(true);
    try {
      const res = await api.post("/api/admin/problems", {
        title: title.trim(),
        description: description.trim(),
        difficulty,
        tags: tags.trim(),
      });
      const created = res.data;
      setSuccess(`Problem created: #${created?.id} ${created?.title || ""}`);
      setProblemId(String(created?.id || ""));
      setTitle("");
      setDescription("");
      setDifficulty("EASY");
      setTags("");
      setActiveTab("testcase");
      setTcProblemId(String(created?.id || ""));
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "Failed to create problem.";
      setError(msg);
    } finally {
      setCreating(false);
    }
  }

  async function addTestCase(e) {
    e.preventDefault();
    setError("");
    setSuccess("");
    setCreating(true);
    try {
      if (!tcProblemId) {
        throw new Error("Problem ID is required to add test cases.");
      }
      const res = await api.post(`/api/admin/problems/${tcProblemId}/testcases`, {
        inputData,
        expectedOutput,
        isHidden,
      });
      setSuccess(`Test case added: #${res.data?.id || ""}`);
      setInputData("");
      setExpectedOutput("");
      setIsHidden(false);
    } catch (err) {
      const msg = err?.response?.data?.message || err?.message || "Failed to add test case.";
      setError(msg);
    } finally {
      setCreating(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-black tracking-tight">Admin Panel</h1>
        <p className="mt-2 text-sm text-slate-400">Create problems and add test cases.</p>
      </div>

      {error ? (
        <div className="mb-4 rounded-xl border border-rose-800/60 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
          {error}
        </div>
      ) : null}
      {success ? (
        <div className="mb-4 rounded-xl border border-emerald-800/60 bg-emerald-950/30 px-4 py-3 text-sm text-emerald-200">
          {success}
        </div>
      ) : null}

      <div className="mb-4 flex flex-wrap gap-2">
        <button
          className={activeTab === "problem" ? "btn-primary" : "btn-secondary"}
          onClick={() => setActiveTab("problem")}
          type="button"
        >
          Create problem
        </button>
        <button
          className={activeTab === "testcase" ? "btn-primary" : "btn-secondary"}
          onClick={() => setActiveTab("testcase")}
          type="button"
        >
          Add test case
        </button>
      </div>

      {activeTab === "problem" ? (
        <div className="card p-6">
          <form onSubmit={createProblem} className="grid gap-4 lg:grid-cols-2">
            <div className="lg:col-span-2">
              <div className="label mb-1">Title</div>
              <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="lg:col-span-2">
              <div className="label mb-1">Description</div>
              <textarea
                className="input min-h-[160px] resize-y font-mono"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </div>

            <div>
              <div className="label mb-1">Difficulty</div>
              <select className="input" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
                {diffOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <div className="label mb-1">Tags (comma-separated)</div>
              <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} required />
            </div>

            <div className="lg:col-span-2 flex items-center justify-end gap-3">
              <button className="btn-primary" disabled={creating}>
                {creating ? "Creating..." : "Create problem"}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="card p-6">
          <form onSubmit={addTestCase} className="grid gap-4 lg:grid-cols-2">
            <div>
              <div className="label mb-1">Problem ID</div>
              <input
                className="input"
                value={tcProblemId}
                onChange={(e) => setTcProblemId(e.target.value)}
                placeholder={problemId ? `Last created: ${problemId}` : "e.g. 1"}
                required
              />
            </div>

            <div className="flex items-end">
              <label className="inline-flex items-center gap-2 text-sm text-slate-200">
                <input
                  type="checkbox"
                  className="h-4 w-4 rounded border-slate-700 bg-slate-950"
                  checked={isHidden}
                  onChange={(e) => setIsHidden(e.target.checked)}
                />
                Hidden test case
              </label>
            </div>

            <div className="lg:col-span-2">
              <div className="label mb-1">Input</div>
              <textarea
                className="input min-h-[100px] resize-y font-mono"
                value={inputData}
                onChange={(e) => setInputData(e.target.value)}
                required
              />
            </div>

            <div className="lg:col-span-2">
              <div className="label mb-1">Expected Output</div>
              <textarea
                className="input min-h-[100px] resize-y font-mono"
                value={expectedOutput}
                onChange={(e) => setExpectedOutput(e.target.value)}
                required
              />
            </div>

            <div className="lg:col-span-2 flex items-center justify-end gap-3">
              <button className="btn-primary" disabled={creating}>
                {creating ? "Saving..." : "Add test case"}
              </button>
            </div>
          </form>
        </div>
      )}

      {creating ? (
        <div className="mt-4">
          <LoadingSpinner label="Talking to backend..." />
        </div>
      ) : null}
    </div>
  );
}

