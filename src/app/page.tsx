import ContrastChecker from "@/components/ContrastChecker";
import { THRESHOLDS } from "@/lib/contrast";

const faqs = [
  {
    q: "What counts as “large” text?",
    a: "WCAG treats text as large when it is at least 18pt (about 24px) in regular weight, or at least 14pt (about 18.67px) in bold. Larger glyphs are easier to read, so they get a lower contrast requirement.",
  },
  {
    q: "Do logos and decorative images need to pass?",
    a: "No. Pure decoration, inactive controls, and logotypes are exempt from the text contrast rules. Meaningful UI parts such as input borders and icons have their own 3:1 guideline (WCAG 2.1 SC 1.4.11).",
  },
  {
    q: "Which level should I aim for?",
    a: "AA is the usual legal and policy baseline and is a good default for body copy. AAA is stricter and is worth targeting for long-form reading or audiences with low vision, but it is not always achievable for every brand palette.",
  },
  {
    q: "Why does the ratio never go below 1 or above 21?",
    a: "The formula compares the lighter and darker luminance, each offset by 0.05. Identical colors give exactly 1:1, and black against white gives the maximum, 21:1.",
  },
  {
    q: "Does this tool send my colors anywhere?",
    a: "No. All math runs in your browser and nothing is uploaded or stored.",
  },
];

const table = [
  { level: "AA", type: "Normal text", ratio: THRESHOLDS.aaNormal },
  { level: "AA", type: "Large text", ratio: THRESHOLDS.aaLarge },
  { level: "AAA", type: "Normal text", ratio: THRESHOLDS.aaaNormal },
  { level: "AAA", type: "Large text", ratio: THRESHOLDS.aaaLarge },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="text-sm font-semibold text-indigo-600">WCAG 2.1</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Color Contrast Checker
          </h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Pick a text and background color, see the exact contrast ratio, and find out instantly
            whether it meets AA and AAA. Everything runs locally in your browser.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-4 py-8 sm:px-6">
        <ContrastChecker />

        <section aria-labelledby="how-heading" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
          <h2 id="how-heading" className="text-xl font-bold text-slate-900">
            How WCAG contrast works
          </h2>
          <div className="mt-4 grid gap-8 md:grid-cols-2">
            <div className="space-y-3 text-sm leading-relaxed text-slate-700">
              <p>
                Each color is first converted from sRGB to linear light. From that we get its
                relative luminance: a number from 0 (pure black) to 1 (pure white) that weighs green
                most heavily, then red, then blue, matching how human eyes respond.
              </p>
              <p>
                The contrast ratio compares the brighter color with the darker one:{" "}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">
                  (L<sub>light</sub> + 0.05) ÷ (L<sub>dark</sub> + 0.05)
                </code>
                . The result ranges from 1:1 (no contrast) to 21:1 (black on white).
              </p>
              <p>
                Your ratio is then compared against four targets, depending on the conformance level
                and on the size of the text.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-2 pr-4 font-semibold">Level</th>
                    <th className="py-2 pr-4 font-semibold">Text type</th>
                    <th className="py-2 font-semibold">Minimum ratio</th>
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
                Large text: 24px (18pt) regular or 18.67px (14pt) bold and above.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="mb-4 text-xl font-bold text-slate-900">
            Frequently asked questions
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
        Built for accessible design. No data leaves your browser.
      </footer>
    </div>
  );
}
