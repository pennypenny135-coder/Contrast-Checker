/**
 * Pure WCAG 2.1 colour-contrast helpers. No DOM or React dependencies.
 */

export type RGB = { r: number; g: number; b: number };

export const THRESHOLDS = {
  aaNormal: 4.5,
  aaLarge: 3,
  aaaNormal: 7,
  aaaLarge: 4.5,
} as const;

export type WcagResults = {
  aaNormal: boolean;
  aaLarge: boolean;
  aaaNormal: boolean;
  aaaLarge: boolean;
};

export type OverallGrade = "Fail" | "AA Large" | "AA" | "AAA";

/** Accepts "#abc", "abc", "#aabbcc", "aabbcc". Returns "#AABBCC" or null. */
export function normalizeHex(input: string): string | null {
  const raw = input.trim().replace(/^#+/, "");
  if (/^[0-9a-fA-F]{3}$/.test(raw)) {
    return (
      "#" +
      raw
        .split("")
        .map((c) => c + c)
        .join("")
        .toUpperCase()
    );
  }
  if (/^[0-9a-fA-F]{6}$/.test(raw)) {
    return "#" + raw.toUpperCase();
  }
  return null;
}

export function isValidHex(input: string): boolean {
  return normalizeHex(input) !== null;
}

export function hexToRgb(input: string): RGB | null {
  const hex = normalizeHex(input);
  if (!hex) return null;
  return {
    r: parseInt(hex.slice(1, 3), 16),
    g: parseInt(hex.slice(3, 5), 16),
    b: parseInt(hex.slice(5, 7), 16),
  };
}

function clampChannel(n: number): number {
  return Math.min(255, Math.max(0, Math.round(n)));
}

export function rgbToHex({ r, g, b }: RGB): string {
  return (
    "#" +
    [r, g, b]
      .map((v) => clampChannel(v).toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

/** WCAG 2.1 relative luminance of an sRGB colour (channels 0–255). */
export function relativeLuminance({ r, g, b }: RGB): number {
  const lin = (v: number) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/** Contrast ratio between two luminance values (1–21). */
export function contrastFromLuminance(l1: number, l2: number): number {
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

export function contrastRatioRgb(a: RGB, b: RGB): number {
  return contrastFromLuminance(relativeLuminance(a), relativeLuminance(b));
}

/** Contrast ratio between two HEX colours, or null if either is invalid. */
export function contrastRatio(fg: string, bg: string): number | null {
  const a = hexToRgb(fg);
  const b = hexToRgb(bg);
  if (!a || !b) return null;
  return contrastRatioRgb(a, b);
}

/** Evaluate the four WCAG 2.1 thresholds against a raw (unrounded) ratio. */
export function evaluateWcag(ratio: number): WcagResults {
  return {
    aaNormal: ratio >= THRESHOLDS.aaNormal,
    aaLarge: ratio >= THRESHOLDS.aaLarge,
    aaaNormal: ratio >= THRESHOLDS.aaaNormal,
    aaaLarge: ratio >= THRESHOLDS.aaaLarge,
  };
}

export function overallGrade(ratio: number): OverallGrade {
  const r = evaluateWcag(ratio);
  if (r.aaaNormal) return "AAA";
  if (r.aaNormal) return "AA";
  if (r.aaLarge) return "AA Large";
  return "Fail";
}

/**
 * Format a ratio for display. Truncates (never rounds up) to 2 decimals so a
 * value like 4.496 is never shown as "4.50" while still failing.
 */
export function formatRatio(ratio: number): string {
  const truncated = Math.floor(ratio * 100 + 1e-9) / 100;
  return `${truncated.toFixed(2)}:1`;
}

/* ---------- HSL helpers & auto-fix ---------- */

type HSL = { h: number; s: number; l: number };

function rgbToHsl({ r, g, b }: RGB): HSL {
  const rn = r / 255;
  const gn = g / 255;
  const bn = b / 255;
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h: number;
  if (max === rn) h = ((gn - bn) / d) % 6;
  else if (max === gn) h = (bn - rn) / d + 2;
  else h = (rn - gn) / d + 4;
  h *= 60;
  if (h < 0) h += 360;
  return { h, s, l };
}

function hslToRgb({ h, s, l }: HSL): RGB {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const hp = h / 60;
  const x = c * (1 - Math.abs((hp % 2) - 1));
  let r1 = 0;
  let g1 = 0;
  let b1 = 0;
  if (hp < 1) [r1, g1, b1] = [c, x, 0];
  else if (hp < 2) [r1, g1, b1] = [x, c, 0];
  else if (hp < 3) [r1, g1, b1] = [0, c, x];
  else if (hp < 4) [r1, g1, b1] = [0, x, c];
  else if (hp < 5) [r1, g1, b1] = [x, 0, c];
  else [r1, g1, b1] = [c, 0, x];
  const m = l - c / 2;
  return {
    r: clampChannel((r1 + m) * 255),
    g: clampChannel((g1 + m) * 255),
    b: clampChannel((b1 + m) * 255),
  };
}

/**
 * Suggest the nearest foreground colour (same hue & saturation, adjusted
 * lightness) that reaches `target` contrast against `bg`.
 * Returns null if inputs are invalid. Returns the original colour if it
 * already passes.
 */
export function suggestForeground(
  fg: string,
  bg: string,
  target: number = THRESHOLDS.aaNormal,
): string | null {
  const fgRgb = hexToRgb(fg);
  const bgRgb = hexToRgb(bg);
  if (!fgRgb || !bgRgb) return null;
  if (contrastRatioRgb(fgRgb, bgRgb) >= target) return rgbToHex(fgRgb);

  const hsl = rgbToHsl(fgRgb);
  const STEPS = 1000;

  const scan = (direction: 1 | -1): { hex: string; delta: number } | null => {
    for (let i = 1; i <= STEPS; i++) {
      const l = hsl.l + (direction * i) / STEPS;
      if (l < 0 || l > 1) return null;
      const candidate = hslToRgb({ ...hsl, l });
      if (contrastRatioRgb(candidate, bgRgb) >= target) {
        return { hex: rgbToHex(candidate), delta: i };
      }
    }
    return null;
  };

  const lighter = scan(1);
  const darker = scan(-1);

  if (lighter && darker) return lighter.delta < darker.delta ? lighter.hex : darker.hex;
  if (lighter) return lighter.hex;
  if (darker) return darker.hex;

  // Fallback: pure black or white, whichever contrasts more.
  const black: RGB = { r: 0, g: 0, b: 0 };
  const white: RGB = { r: 255, g: 255, b: 255 };
  return contrastRatioRgb(black, bgRgb) >= contrastRatioRgb(white, bgRgb)
    ? "#000000"
    : "#FFFFFF";
}
