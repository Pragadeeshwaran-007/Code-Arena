import { useMemo } from "react";

const TEMPLATES = {
  java: `import java.util.*;

public class Main {
  public static void main(String[] args) {
    Scanner sc = new Scanner(System.in);
    // Write your solution here
  }
}
`,
  python: `# Write your solution here
`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
  ios::sync_with_stdio(false);
  cin.tie(nullptr);
  // Write your solution here
  return 0;
}
`,
};

export default function CodeEditor({ language, setLanguage, code, setCode, disabled }) {
  const options = useMemo(
    () => [
      { value: "java", label: "Java" },
      { value: "python", label: "Python" },
      { value: "cpp", label: "C++" },
    ],
    []
  );

  function handleLanguageChange(e) {
    const next = e.target.value;
    setLanguage(next);
    if (!code || code.trim().length < 10) {
      setCode(TEMPLATES[next] || "");
    }
  }

  return (
    <div className="card overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-900/70 px-4 py-3">
        <div className="text-sm font-semibold text-slate-200">Editor</div>
        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-slate-400">Language</label>
          <select
            className="rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 text-sm text-slate-100 outline-none focus:ring-2 focus:ring-indigo-600/60"
            value={language}
            onChange={handleLanguageChange}
            disabled={disabled}
          >
            {options.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <textarea
        className="min-h-[320px] w-full resize-y bg-slate-950/60 p-4 font-mono text-sm leading-6 text-slate-100 outline-none"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        spellCheck={false}
        disabled={disabled}
      />
    </div>
  );
}

