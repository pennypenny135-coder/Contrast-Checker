type Props = {
  fg: string;
  bg: string;
};

export default function LivePreview({ fg, bg }: Props) {
  return (
    <section aria-labelledby="preview-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 id="preview-heading" className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        Live preview
      </h2>
      <div
        className="space-y-4 rounded-xl border border-slate-200 p-5 sm:p-6"
        style={{ backgroundColor: bg, color: fg }}
      >
        <div>
          <p className="text-[24px] leading-tight">Large text heading</p>
          <p className="mt-1 text-xs opacity-100" style={{ color: fg }}>
            24px / 18pt regular
          </p>
        </div>
        <div>
          <p className="text-[18.67px] font-bold leading-snug">Bold large text sample</p>
          <p className="mt-1 text-xs">18.67px / 14pt bold</p>
        </div>
        <p className="text-base leading-relaxed">
          Normal body copy at 16px. Good contrast keeps reading comfortable for everyone, including
          people with low vision or anyone using a screen in bright sunlight.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            className="rounded-lg px-4 py-2 text-sm font-semibold"
            style={{ backgroundColor: fg, color: bg }}
          >
            Primary button
          </button>
          <button
            type="button"
            className="rounded-lg border-2 px-4 py-2 text-sm font-semibold"
            style={{ borderColor: fg, color: fg, backgroundColor: "transparent" }}
          >
            Outline button
          </button>
          <input
            type="text"
            aria-label="Sample input"
            placeholder="Sample input"
            className="min-w-0 flex-1 rounded-lg border-2 bg-transparent px-3 py-2 text-sm outline-none placeholder:opacity-70"
            style={{ borderColor: fg, color: fg }}
          />
        </div>
      </div>
    </section>
  );
}
