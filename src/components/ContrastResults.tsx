import {
  THRESHOLDS,
  evaluateWcag,
  formatRatio,
  overallGrade,
  type OverallGrade,
} from "@/lib/contrast";

type Props = {
  ratio: number;
  fixSuggestion: string | null;
  onApplyFix: () => void;
};

const gradeStyles: Record<OverallGrade, string> = {
  Fail: "bg-red-100 text-red-800 ring-red-200",
  "AA Large": "bg-amber-100 text-amber-800 ring-amber-200",
  AA: "bg-emerald-100 text-emerald-800 ring-emerald-200",
  AAA: "bg-emerald-600 text-white ring-emerald-700",
};

export default function ContrastResults({ ratio, fixSuggestion, onApplyFix }: Props) {
  const results = evaluateWcag(ratio);
  const grade = overallGrade(ratio);

  const cards = [
    { key: "aaNormal", title: "AA · Normal text", need: THRESHOLDS.aaNormal, pass: results.aaNormal },
    { key: "aaLarge", title: "AA · Large text", need: THRESHOLDS.aaLarge, pass: results.aaLarge },
    { key: "aaaNormal", title: "AAA · Normal text", need: THRESHOLDS.aaaNormal, pass: results.aaaNormal },
    { key: "aaaLarge", title: "AAA · Large text", need: THRESHOLDS.aaaLarge, pass: results.aaaLarge },
  ];

  return (
    <section aria-labelledby="results-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 id="results-heading" className="text-sm font-semibold uppercase tracking-wide text-slate-500">
        Contrast ratio
      </h2>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <p className="text-5xl font-bold tabular-nums tracking-tight text-slate-900" aria-live="polite">
          {formatRatio(ratio)}
        </p>
        <span
          className={`rounded-full px-3 py-1 text-sm font-semibold ring-1 ring-inset ${gradeStyles[grade]}`}
        >
          {grade === "Fail" ? "Fail" : grade === "AA Large" ? "AA (large text only)" : grade}
        </span>
      </div>

      {!results.aaNormal && fixSuggestion && (
        <div className="mt-4 flex flex-wrap items-center gap-3 rounded-xl border border-indigo-200 bg-indigo-50 p-3">
          <span
            className="h-8 w-8 shrink-0 rounded-md border border-slate-300"
            style={{ backgroundColor: fixSuggestion }}
            aria-hidden="true"
          />
          <p className="min-w-0 flex-1 text-sm text-indigo-900">
            Nearest compliant text color:{" "}
            <span className="font-mono font-semibold">{fixSuggestion}</span>
          </p>
          <button
            type="button"
            onClick={onApplyFix}
            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-300"
          >
            Fix for AA
          </button>
        </div>
      )}

      <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {cards.map((c) => (
          <li
            key={c.key}
            className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${
              c.pass ? "border-emerald-200 bg-emerald-50" : "border-red-200 bg-red-50"
            }`}
          >
            <div>
              <p className="text-sm font-semibold text-slate-900">{c.title}</p>
              <p className="text-xs text-slate-600">Requires ≥ {c.need}:1</p>
            </div>
            <span
              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                c.pass ? "bg-emerald-600 text-white" : "bg-red-600 text-white"
              }`}
            >
              <span aria-hidden="true">{c.pass ? "✓" : "✕"}</span>
              {c.pass ? "Pass" : "Fail"}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
