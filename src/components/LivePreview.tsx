type Props = {
  fg: string;
  bg: string;
};

export default function LivePreview({ fg, bg }: Props) {
  return (
    <section aria-labelledby="preview-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <h2 id="preview-heading" className="mb-3 text-sm font-semibold uppercase tracking-wide text-slate-500">
        即時預覽
      </h2>
      <div
        className="space-y-4 rounded-xl border border-slate-200 p-5 sm:p-6"
        style={{ backgroundColor: bg, color: fg }}
      >
        <div>
          <p className="text-[24px] leading-tight">大文字標題</p>
          <p className="mt-1 text-xs opacity-100" style={{ color: fg }}>
            24px / 18pt 一般
          </p>
        </div>
        <div>
          <p className="text-[18.67px] font-bold leading-snug">粗體大文字範例</p>
          <p className="mt-1 text-xs">18.67px / 14pt 粗體</p>
        </div>
        <p className="text-base leading-relaxed">
          16px 的一般內文。良好的對比度能讓每個人都能舒適閱讀，包括低視力者，以及在強烈陽光下使用螢幕的人。
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            className="rounded-lg px-4 py-2 text-sm font-semibold"
            style={{ backgroundColor: fg, color: bg }}
          >
            主要按鈕
          </button>
          <button
            type="button"
            className="rounded-lg border-2 px-4 py-2 text-sm font-semibold"
            style={{ borderColor: fg, color: fg, backgroundColor: "transparent" }}
          >
            外框按鈕
          </button>
          <input
            type="text"
            aria-label="輸入範例"
            placeholder="輸入範例"
            className="min-w-0 flex-1 rounded-lg border-2 bg-transparent px-3 py-2 text-sm outline-none placeholder:opacity-70"
            style={{ borderColor: fg, color: fg }}
          />
        </div>
      </div>
    </section>
  );
}
