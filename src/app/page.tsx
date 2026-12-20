import ContrastChecker from "@/components/ContrastChecker";
import { THRESHOLDS } from "@/lib/contrast";

const faqs = [
  {
    q: "什麼算作「大型」文字？",
    a: "WCAG 將文字視為大型的標準是：一般字體至少 18pt（約 24px），或粗體至少 14pt（約 18.67px）。較大的字體較容易閱讀，因此對比度要求較低。",
  },
  {
    q: "標誌和裝飾性圖片需要通過嗎？",
    a: "不需要。純裝飾、非作用中的控制項及標誌（logotype）不受文字對比度規則規範。而具有意義的介面元素（例如輸入框邊框和圖示）則適用其本身的 3:1 指引（WCAG 2.1 SC 1.4.11）。",
  },
  {
    q: "我應該以哪個等級為目標？",
    a: "AA 是一般的法律與政策基準，也是內文的首選預設值。AAA 更為嚴格，值得作為長篇閱讀或低視力受眾的目標，但並非每個品牌色盤都能達到。",
  },
  {
    q: "為什麼對比度不會低於 1 或高於 21？",
    a: "公式會比較較亮與較暗的亮度，兩者各自加上 0.05 的偏移量。完全相同的顏色正好是 1:1，而黑底白字則是最大值 21:1。",
  },
  {
    q: "這個工具會把我的顏色傳送到哪裡嗎？",
    a: "不會。所有運算都在你的瀏覽器中執行，沒有任何東西被上傳或儲存。",
  },
];

const table = [
  { level: "AA", type: "一般文字", ratio: THRESHOLDS.aaNormal },
  { level: "AA", type: "大文字", ratio: THRESHOLDS.aaLarge },
  { level: "AAA", type: "一般文字", ratio: THRESHOLDS.aaaNormal },
  { level: "AAA", type: "大文字", ratio: THRESHOLDS.aaaLarge },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-sm font-semibold text-indigo-600">WCAG 2.1</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            色彩對比度檢查工具
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            挑選文字與背景顏色，即可看到精確的對比度，並立即確認是否符合 AA 與 AAA 標準。所有運算都在你的瀏覽器中完成。
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
        <ContrastChecker />

        <section aria-labelledby="how-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 id="how-heading" className="text-xl font-bold text-slate-900">
            WCAG 對比度如何運作
          </h2>
          <div className="mt-4 grid gap-8 md:grid-cols-2">
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                每種顏色會先從 sRGB 轉換為線性光，藉此得出其相對亮度：一個介於 0（純黑）到 1（純白）之間的數值，其中綠色的權重最高，其次是紅色，最後是藍色，以符合人眼的感應方式。
              </p>
              <p>
                對比度是比較較亮與較暗的顏色：{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  (L<sub>light</sub> + 0.05) ÷ (L<sub>dark</sub> + 0.05)
                </code>
                。結果範圍從 1:1（無對比）到 21:1（黑底白字）。
              </p>
              <p>
                接著會依據符合等級與文字大小，將你的對比度與四個門檻進行比較。
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-semibold">等級</th>
                    <th className="py-2 pr-4 font-semibold">文字類型</th>
                    <th className="py-2 font-semibold">最低對比度</th>
                  </tr>
                </thead>
                <tbody>
                  {table.map((row) => (
                    <tr key={row.level + row.type} className="border-b border-slate-100">
                      <td className="py-2 pr-4 font-medium text-slate-900">{row.level}</td>
                      <td className="py-2 pr-4 text-slate-700">{row.type}</td>
                      <td className="py-2 font-mono text-slate-900">{row.ratio}:1</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-slate-500">
                大文字：24px（18pt）一般字體，或 18.67px（14pt）粗體及以上。
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 text-xl font-bold text-slate-900">
            常見問題
          </h2>
          <div className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-slate-900 [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-slate-400 transition-transform group-open:rotate-45" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 text-center text-sm text-slate-500">
        為無障礙設計而生。資料不會離開你的瀏覽器。
      </footer>
    </div>
  );
}
