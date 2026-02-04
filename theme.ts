import { createThemeFamily } from "./src/helpers";
import * as colors from "./src/colors";

export const themeFamily = createThemeFamily({
  name: "Ice Pop",
  author: "Christian Naths",
  themes: [
    {
      name: "Ice Pop Light",
      appearance: "light",
      style: {
        // Background
        background: colors.white,
        "background.appearance": undefined,
        "surface.background": colors.slate[100],
        "elevated_surface.background": colors.slate[50],
        "drop_target.background": undefined,

        // Text
        text: colors.slate[900],
        "text.muted": colors.slate[800],
        "text.placeholder": colors.slate[500],
        "text.disabled": colors.slate[500],
        "text.accent": colors.blue[600],

        // Icon
        icon: colors.slate[900],
        "icon.muted": colors.slate[500],
        "icon.disabled": colors.slate[500],
        "icon.placeholder": colors.slate[500],
        "icon.accent": colors.blue[600],

        // Border
        border: colors.slate[200],
        "border.variant": colors.slate[200],
        "border.focused": colors.blue[600],
        "border.selected": colors.blue[600],
        "border.transparent": colors.slate[100],
        "border.disabled": colors.slate[200],

        // Editor
        "editor.background": colors.white,
        "editor.foreground": colors.slate[900],
        "editor.gutter.background": colors.white,
        "editor.line_number": colors.slate[400],
        "editor.active_line_number": colors.slate[900],
        "editor.active_line.background": colors.alpha(colors.slate[300], 0.1),
        "editor.highlighted_line.background": colors.slate[100],
        "editor.invisible": undefined,
        "editor.subheader.background": undefined,
        "editor.active_wrap_guide": undefined,
        "editor.wrap_guide": undefined,
        "editor.indent_guide": undefined,
        "editor.indent_guide_active": undefined,
        "editor.document_highlight.bracket_background": undefined,
        "editor.document_highlight.read_background": undefined,
        "editor.document_highlight.write_background": undefined,

        // Tab bar
        "tab_bar.background": colors.slate[100],
        "tab.active_background": colors.white,
        "tab.inactive_background": colors.slate[50],

        // Title bar
        "title_bar.background": colors.slate[100],
        "title_bar.inactive_background": undefined,

        // Status bar
        "status_bar.background": colors.slate[100],

        // Toolbar
        "toolbar.background": colors.white,

        // Panel
        "panel.background": colors.slate[50],
        "panel.focused_border": colors.transparent,
        "panel.indent_guide": undefined,
        "panel.indent_guide_active": undefined,
        "panel.indent_guide_hover": undefined,

        // Pane
        "pane.focused_border": undefined,
        "pane_group.border": undefined,

        // Element
        "element.background": colors.slate[50],
        "element.hover": colors.slate[100],
        "element.active": colors.slate[900],
        "element.selected": colors.alpha(colors.slate[200], 0.5),
        "element.disabled": colors.slate[100],

        // Ghost element
        "ghost_element.background": colors.transparent,
        "ghost_element.hover": colors.slate[100],
        "ghost_element.active": colors.slate[900],
        "ghost_element.selected": colors.slate[200],
        "ghost_element.disabled": colors.slate[50],

        // Scrollbar
        "scrollbar.thumb.background": undefined,
        "scrollbar.thumb.border": undefined,
        "scrollbar.thumb.hover_background": undefined,
        "scrollbar.track.background": undefined,
        "scrollbar.track.border": undefined,

        // Search
        "search.match_background": undefined,

        // Link
        "link_text.hover": undefined,

        // Terminal
        "terminal.background": colors.white,
        "terminal.foreground": colors.slate[900],
        "terminal.bright_foreground": undefined,
        "terminal.dim_foreground": undefined,
        "terminal.ansi.background": undefined,
        "terminal.ansi.black": colors.black,
        "terminal.ansi.red": colors.pink[600],
        "terminal.ansi.green": colors.green[600],
        "terminal.ansi.yellow": colors.amber[600],
        "terminal.ansi.blue": colors.blue[600],
        "terminal.ansi.magenta": colors.violet[600],
        "terminal.ansi.cyan": colors.cyan[600],
        "terminal.ansi.white": colors.white,
        "terminal.ansi.bright_black": undefined,
        "terminal.ansi.bright_red": undefined,
        "terminal.ansi.bright_green": undefined,
        "terminal.ansi.bright_yellow": undefined,
        "terminal.ansi.bright_blue": undefined,
        "terminal.ansi.bright_magenta": undefined,
        "terminal.ansi.bright_cyan": undefined,
        "terminal.ansi.bright_white": undefined,
        "terminal.ansi.dim_black": undefined,
        "terminal.ansi.dim_red": undefined,
        "terminal.ansi.dim_green": undefined,
        "terminal.ansi.dim_yellow": undefined,
        "terminal.ansi.dim_blue": undefined,
        "terminal.ansi.dim_magenta": undefined,
        "terminal.ansi.dim_cyan": undefined,
        "terminal.ansi.dim_white": undefined,

        // Error
        error: colors.rose[400],
        "error.background": colors.rose[50],
        "error.border": colors.rose[200],

        // Warning
        warning: colors.amber[400],
        "warning.background": colors.amber[50],
        "warning.border": colors.amber[200],

        // Success
        success: colors.green[400],
        "success.background": colors.green[50],
        "success.border": colors.green[200],

        // Info
        info: colors.blue[400],
        "info.background": colors.blue[50],
        "info.border": colors.blue[200],

        // Hint
        hint: colors.slate[300],
        "hint.background": colors.slate[50],
        "hint.border": colors.slate[200],

        // Hidden
        hidden: undefined,
        "hidden.background": undefined,
        "hidden.border": undefined,

        // Ignored
        ignored: undefined,
        "ignored.background": undefined,
        "ignored.border": undefined,

        // Predictive
        predictive: undefined,
        "predictive.background": undefined,
        "predictive.border": undefined,

        // Unreachable
        unreachable: undefined,
        "unreachable.background": undefined,
        "unreachable.border": undefined,

        // Git status
        created: colors.green[700],
        "created.background": undefined,
        "created.border": undefined,
        modified: colors.amber[600],
        "modified.background": undefined,
        "modified.border": undefined,
        deleted: colors.pink[600],
        "deleted.background": undefined,
        "deleted.border": undefined,
        conflict: colors.fuchsia[600],
        "conflict.background": undefined,
        "conflict.border": undefined,
        renamed: undefined,
        "renamed.background": undefined,
        "renamed.border": undefined,

        // Players
        players: undefined,

        // Accents
        accents: undefined,

        // Syntax
        syntax: {
          keyword: { color: colors.purple[600] },
          string: { color: colors.green[600] },
          "string.escape": { color: colors.slate[300] },
          "string.regex": { color: colors.green[600] },
          number: { color: colors.indigo[600] },
          boolean: { color: colors.amber[600] },
          constant: { color: colors.blue[600] },
          type: { color: colors.cyan[600] },
          enum: { color: colors.cyan[600] },
          function: { color: colors.cyan[600] },
          constructor: { color: colors.amber[600] },
          variable: { color: colors.slate[900] },
          "variable.special": { color: colors.pink[600] },
          property: { color: colors.slate[900] },
          attribute: { color: colors.blue[600] },
          tag: { color: colors.pink[600] },
          comment: { color: colors.slate[300] },
          "comment.doc": { color: colors.slate[300] },
          operator: { color: colors.slate[400] },
          punctuation: { color: colors.slate[200] },
          "punctuation.bracket": { color: colors.slate[200] },
          "punctuation.delimiter": { color: colors.slate[200] },
        },
      },
    },
  ],
});
