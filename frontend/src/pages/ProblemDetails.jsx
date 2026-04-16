import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axiosConfig";
import LoadingSpinner from "../components/LoadingSpinner";
import CodeEditor from "../components/CodeEditor";

function stripHtml(html) {
  if (!html) return "";
  return String(html).replace(/<[^>]*>/g, "");
}

export default function ProblemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [problem, setProblem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [language, setLanguage] = useState("java");
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await api.get(`/api/problems/${id}`);
        if (!active) return;
        setProblem(res.data || null);
      } catch (err) {
        const msg = err?.response?.data?.message || err?.message || "Failed to load problem.";
        if (active) setError(msg);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  const descriptionText = useMemo(() => stripHtml(problem?.description), [problem?.description]);

  async function handleSubmit() {
    setSubmitError("");
    if (!code || code.trim().length < 10) {
      setSubmitError("Please write a solution before submitting.");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post("/api/submissions/run", {
        problemId: Number(id),
        language,
        code,
      });
      navigate("/submission-result", { state: { result: res.data } });
    } catch (err) {
      const msg =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Submission failed. Please try again.";
      setSubmitError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-slate-400">
            <Link className="hover:text-slate-200" to="/problems">
              Problems
            </Link>{" "}
            <span className="text-slate-600">/</span> #{id}
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight">{problem?.title || "Problem"}</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate(-1)} disabled={submitting}>
            Back
          </button>
          <button className="btn-primary" onClick={handleSubmit} disabled={submitting || loading || !!error}>
            {submitting ? "Submitting..." : "Submit"}
          </button>
        </div>
      </div>

      {loading ? (
        <div className="card p-6">
          <LoadingSpinner label="Loading problem..." />
        </div>
      ) : error ? (
        <div className="card p-6">
          <div className="rounded-xl border border-rose-800/60 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="card p-6">
            <div className="text-sm font-semibold text-slate-200">Description</div>
            <div className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-300">{descriptionText}</div>
            <div className="mt-5 flex flex-wrap gap-2">
              {problem?.difficulty ? <span className="badge">{problem.difficulty}</span> : null}
              {(problem?.tags || "")
                .split(",")
                .map((t) => t.trim())
                .filter(Boolean)
                .slice(0, 10)
                .map((t) => (
                  <span key={t} className="badge">
                    {t}
                  </span>
                ))}
            </div>
          </div>

          <div className="space-y-4">
            {submitError ? (
              <div className="rounded-xl border border-rose-800/60 bg-rose-950/40 px-4 py-3 text-sm text-rose-200">
                {submitError}
              </div>
            ) : null}

            <CodeEditor
              language={language}
              setLanguage={setLanguage}
              code={code}
              setCode={setCode}
              disabled={submitting}
            />

            <div className="flex items-center justify-end gap-3">
              <button className="btn-secondary" onClick={() => setCode("")} disabled={submitting}>
                Clear
              </button>
              <button className="btn-primary" onClick={handleSubmit} disabled={submitting}>
                {submitting ? "Running..." : "Run submission"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

