import type {
  ThemeFamilyContent,
  ThemeContent,
  ThemeStyleContent,
  AppearanceContent,
  HighlightStyleContent,
} from "./types/zed-theme.d.ts";

type ThemeStyleProperties = {
  [K in keyof ThemeStyleContent as string extends K
    ? never
    : K]: ThemeStyleContent[K];
};

type StrictThemeContent = {
  name: string;
  appearance: AppearanceContent;
  style: ThemeStyleProperties;
};

type StrictThemeFamilyContent = {
  name: string;
  author: string;
  themes: StrictThemeContent[];
};

export const createThemeFamily = (
  family: StrictThemeFamilyContent,
): ThemeFamilyContent => family;

export const createTheme = (theme: StrictThemeContent): ThemeContent => theme;

export const createStyle = (style: ThemeStyleProperties): ThemeStyleContent =>
  style;

export const createSyntax = (
  syntax: Record<string, HighlightStyleContent>,
): Record<string, HighlightStyleContent> => syntax;
