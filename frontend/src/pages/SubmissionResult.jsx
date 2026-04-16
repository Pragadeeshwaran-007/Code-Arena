import { Link, useLocation, useNavigate } from "react-router-dom";
import { useMemo } from "react";

function verdictStyle(verdict) {
  const v = (verdict || "").toUpperCase();
  if (v === "ACCEPTED") return "border-emerald-800/60 bg-emerald-950/30 text-emerald-200";
  if (v === "WRONG_ANSWER") return "border-rose-800/60 bg-rose-950/30 text-rose-200";
  if (v === "TIME_LIMIT_EXCEEDED") return "border-amber-800/60 bg-amber-950/30 text-amber-200";
  if (v === "COMPILATION_ERROR") return "border-amber-800/60 bg-amber-950/30 text-amber-200";
  if (v === "RUNTIME_ERROR") return "border-rose-800/60 bg-rose-950/30 text-rose-200";
  return "border-slate-700 bg-slate-800/60 text-slate-200";
}

export default function SubmissionResult() {
  const location = useLocation();
  const navigate = useNavigate();

  const result = location.state?.result || null;

  const testcases = useMemo(() => {
    const list = result?.testCaseResults;
    return Array.isArray(list) ? list : [];
  }, [result]);

  if (!result) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="card p-8 text-center">
          <div className="text-lg font-bold">No result to show</div>
          <p className="mt-2 text-sm text-slate-400">Run a submission from a problem page first.</p>
          <div className="mt-6">
            <Link to="/problems" className="btn-primary">
              Go to problems
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs font-semibold text-slate-400">
            Problem:{" "}
            <span className="text-slate-200">{result.problemTitle || `#${result.problemId}`}</span>
          </div>
          <h1 className="mt-2 text-2xl font-black tracking-tight">Submission Result</h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="btn-secondary" onClick={() => navigate(-1)}>
            Back
          </button>
          <Link className="btn-primary" to={`/problems/${result.problemId}`}>
            Try again
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-1">
          <div className="text-sm font-semibold text-slate-200">Summary</div>
          <div className="mt-4 space-y-3 text-sm text-slate-300">
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400">Verdict</span>
              <span className={`badge ${verdictStyle(result.verdict)}`}>{result.verdict}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400">Language</span>
              <span className="font-semibold text-slate-100">{result.language}</span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-slate-400">User</span>
              <span className="font-semibold text-slate-100">{result.username}</span>
            </div>
          </div>
        </div>

        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <div className="text-sm font-semibold text-slate-200">Test cases</div>
            <div className="text-xs text-slate-400">{testcases.length} total</div>
          </div>

          <div className="mt-4 space-y-4">
            {testcases.length === 0 ? (
              <div className="text-sm text-slate-400">No test case details returned.</div>
            ) : (
              testcases.map((tc, idx) => (
                <div key={tc.testCaseId ?? idx} className="rounded-2xl border border-slate-800 bg-slate-950/40 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="text-sm font-semibold text-slate-200">
                      TestCase #{tc.testCaseId ?? idx + 1}
                    </div>
                    <span className={`badge ${verdictStyle(tc.verdict)}`}>{tc.verdict}</span>
                  </div>

                  <div className="mt-3 grid gap-3 md:grid-cols-2">
                    <div>
                      <div className="text-xs font-semibold text-slate-400">Input</div>
                      <pre className="mt-1 whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-200">
                        {tc.input ?? "[hidden]"}
                      </pre>
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-slate-400">Expected</div>
                      <pre className="mt-1 whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-200">
                        {tc.expectedOutput ?? "[hidden]"}
                      </pre>
                    </div>
                  </div>

                  <div className="mt-3">
                    <div className="text-xs font-semibold text-slate-400">Actual Output</div>
                    <pre className="mt-1 whitespace-pre-wrap rounded-xl border border-slate-800 bg-slate-950/60 p-3 text-xs text-slate-200">
                      {tc.actualOutput ?? ""}
                    </pre>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

