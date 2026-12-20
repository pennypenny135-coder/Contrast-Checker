"use client";

import { useMemo, useState } from "react";
import ColorInput from "./ColorInput";
import ContrastResults from "./ContrastResults";
import LivePreview from "./LivePreview";
import { contrastRatio, suggestForeground } from "@/lib/contrast";

export default function ContrastChecker() {
  const [fg, setFg] = useState("#111827");
  const [bg, setBg] = useState("#FFFFFF");

  const ratio = useMemo(() => contrastRatio(fg, bg) ?? 1, [fg, bg]);
  const suggestion = useMemo(() => suggestForeground(fg, bg), [fg, bg]);

  function swap() {
    setFg(bg);
    setBg(fg);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <section
          aria-labelledby="colors-heading"
          className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
        >
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 id="colors-heading" className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Colors
            </h2>
            <button
              type="button"
              onClick={swap}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
            >
              <span aria-hidden="true">⇅</span> Swap colors
            </button>
          </div>
          <div className="space-y-2">
            <ColorInput id="fg" label="Text color (foreground)" value={fg} onChange={setFg} />
            <ColorInput id="bg" label="Background color" value={bg} onChange={setBg} />
          </div>
        </section>

        <LivePreview fg={fg} bg={bg} />
      </div>

      <ContrastResults
        ratio={ratio}
        fixSuggestion={suggestion}
        onApplyFix={() => suggestion && setFg(suggestion)}
      />
    </div>
  );
}
