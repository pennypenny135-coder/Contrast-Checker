"use client";

import { useRef, useState } from "react";
import { normalizeHex } from "@/lib/contrast";

type Props = {
  id: string;
  label: string;
  /** Always a valid, normalized "#RRGGBB" value. */
  value: string;
  onChange: (hex: string) => void;
};

export default function ColorInput({ id, label, value, onChange }: Props) {
  // `draft` holds what the user is typing; null means "mirror the value prop".
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const text = draft ?? value;
  const invalid = draft !== null && normalizeHex(draft) === null;

  function handleText(raw: string) {
    let next = raw.replace(/\s/g, "");
    if (next && !next.startsWith("#")) next = "#" + next;
    next = next.slice(0, 7);
    setDraft(next);
    const hex = normalizeHex(next);
    if (hex) onChange(hex);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const el = document.createElement("textarea");
      el.value = value;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      document.body.removeChild(el);
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1500);
  }

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="flex items-stretch gap-2">
        <input
          type="color"
          aria-label={`${label} color picker`}
          value={value.toLowerCase()}
          onChange={(e) => {
            setDraft(null);
            onChange(e.target.value.toUpperCase());
          }}
          className="h-11 w-14 shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white p-1"
        />
        <input
          id={id}
          type="text"
          inputMode="text"
          autoComplete="off"
          spellCheck={false}
          value={text}
          onChange={(e) => handleText(e.target.value)}
          onBlur={() => setDraft(null)}
          aria-invalid={invalid}
          aria-describedby={invalid ? `${id}-error` : undefined}
          placeholder="#000000"
          className={`min-w-0 flex-1 rounded-lg border bg-white px-3 font-mono text-sm uppercase outline-none focus:ring-2 ${
            invalid
              ? "border-amber-400 focus:ring-amber-200"
              : "border-slate-300 focus:border-slate-400 focus:ring-slate-200"
          }`}
        />
        <button
          type="button"
          onClick={copy}
          className="w-20 shrink-0 rounded-lg border border-slate-300 bg-white px-3 text-sm font-medium text-slate-700 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-300"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>
      <p
        id={`${id}-error`}
        role={invalid ? "alert" : undefined}
        className="mt-1.5 min-h-5 text-xs text-amber-700"
      >
        {invalid ? "Enter a 3- or 6-digit HEX code, e.g. #FFF or #1A2B3C. Showing the last valid color." : ""}
      </p>
    </div>
  );
}
