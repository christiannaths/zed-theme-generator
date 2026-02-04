import type {
  ThemeStyleContent,
  HighlightStyleContent,
} from "./zed-theme.d.ts";

// Extract all keys from ThemeStyleContent except 'syntax' and 'players'
type StyleKey = Exclude<
  keyof ThemeStyleContent,
  "syntax" | "players" | "accents"
>;

// Extract keys from HighlightStyleContent and prefix with syntax token names
// Common syntax tokens in Zed themes
type SyntaxToken =
  | "attribute"
  | "boolean"
  | "comment"
  | "comment.doc"
  | "constant"
  | "constructor"
  | "embedded"
  | "emphasis"
  | "emphasis.strong"
  | "enum"
  | "function"
  | "hint"
  | "keyword"
  | "label"
  | "link_text"
  | "link_uri"
  | "number"
  | "operator"
  | "predictive"
  | "preproc"
  | "primary"
  | "property"
  | "punctuation"
  | "punctuation.bracket"
  | "punctuation.delimiter"
  | "punctuation.list_marker"
  | "punctuation.special"
  | "string"
  | "string.escape"
  | "string.regex"
  | "string.special"
  | "string.special.symbol"
  | "tag"
  | "text.literal"
  | "title"
  | "type"
  | "variable"
  | "variable.special"
  | "variant";

type HighlightKey = Exclude<keyof HighlightStyleContent, symbol>;

// Syntax keys are syntax.token.property (e.g., "syntax.boolean.color", "syntax.keyword.font_style")
type SyntaxKey = `syntax.${SyntaxToken}.${HighlightKey}`;

type ThemePropertyKey = StyleKey | SyntaxKey;

export type ThemeConfig = {
  name: string;
  appearance: "light" | "dark";
  style: {
    [paletteKey: string]: ThemePropertyKey[];
  };
};
