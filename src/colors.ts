import chroma from "chroma-js";

const shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] as const;
type Shade = (typeof shades)[number];

const shadeLightness: Record<Shade, number> = {
  50: 0.97,
  100: 0.94,
  200: 0.86,
  300: 0.76,
  400: 0.62,
  500: 0.5,
  600: 0.42,
  700: 0.34,
  800: 0.26,
  900: 0.18,
  950: 0.1,
};

const generateShade = (baseColor: string, shade: Shade): string => {
  const color = chroma(baseColor);
  const [h, s] = color.hsl();
  const l = shadeLightness[shade];
  return chroma.hsl(h, s, l).hex();
};

type ColorShades = {
  50: string;
  100: string;
  200: string;
  300: string;
  400: string;
  500: string;
  600: string;
  700: string;
  800: string;
  900: string;
  950: string;
};

const generateColorShades = (baseColor: string): ColorShades => ({
  50: generateShade(baseColor, 50),
  100: generateShade(baseColor, 100),
  200: generateShade(baseColor, 200),
  300: generateShade(baseColor, 300),
  400: generateShade(baseColor, 400),
  500: generateShade(baseColor, 500),
  600: generateShade(baseColor, 600),
  700: generateShade(baseColor, 700),
  800: generateShade(baseColor, 800),
  900: generateShade(baseColor, 900),
  950: generateShade(baseColor, 950),
});

export const black = "#000000";
export const white = "#ffffff";
export const transparent = "#00000000";
export const slate = generateColorShades("#64748b");
export const gray = generateColorShades("#6b7280");
export const zinc = generateColorShades("#71717a");
export const neutral = generateColorShades("#737373");
export const stone = generateColorShades("#78716c");
export const red = generateColorShades("#ef4444");
export const orange = generateColorShades("#f97316");
export const amber = generateColorShades("#f59e0b");
export const yellow = generateColorShades("#eab308");
export const lime = generateColorShades("#84cc16");
export const green = generateColorShades("#22c55e");
export const emerald = generateColorShades("#10b981");
export const teal = generateColorShades("#14b8a6");
export const cyan = generateColorShades("#06b6d4");
export const sky = generateColorShades("#0ea5e9");
export const blue = generateColorShades("#3b82f6");
export const indigo = generateColorShades("#6366f1");
export const violet = generateColorShades("#8b5cf6");
export const purple = generateColorShades("#a855f7");
export const fuchsia = generateColorShades("#d946ef");
export const pink = generateColorShades("#ec4899");
export const rose = generateColorShades("#f43f5e");

export const alpha = (color: string, opacity: number): string =>
  chroma(color).alpha(opacity).hex("rgba");

export { chroma };
export type { ColorShades, Shade };
