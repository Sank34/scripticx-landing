import type { Monaco } from "@monaco-editor/react";

export const DARK_EDITOR_THEME = "miniscriptplus-dark";
const configuredMonacoInstances = new WeakSet<object>();

/**
 * Monaco needs custom themes to exist before it creates an editor. Registering
 * them from `beforeMount` prevents the initial `vs` theme from getting stuck
 * when Monaco finishes loading after the app has already switched to dark mode.
 */
export function configureMiniScriptMonaco(monaco: Monaco) {
  if (configuredMonacoInstances.has(monaco)) return;
  if (!monaco.languages.getLanguages().some((language: { id: string }) => language.id === "miniscriptplus")) {
    monaco.languages.register({ id: "miniscriptplus" });
  }

  monaco.languages.setMonarchTokensProvider("miniscriptplus", {
    defaultToken: "",
    ignoreCase: true,
    tokenPostfix: ".msp",
    tokenizer: {
      root: [
        [/#.*/, "comment"],
        [/\bFUNCTION\b/, "keyword.function"],
        [/\b(IF|THEN|ELSE|END|WHILE|FOR|FROM|TO|INCR|RETURN)\b/, "keyword.control"],
        [/\b(PRINT|INPUT)\b/, "keyword"],
        [/\b(DIV|MOD|AND|OR|NOT)\b/, "keyword.operator"],
        [/\b(TRUE|FALSE|NULL)\b/, "constant.language"],
        [/\b[A-Za-z_][A-Za-z0-9_]*\b(?=\s*\()/, "type.identifier"],
        [/0[xX][0-9a-fA-F]+/, "number.hex"],
        [/\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/, "number"],
        [/"([^"\\]|\\.)*$/, "string.invalid"],
        [/"/, { token: "string.quote", bracket: "@open", next: "@string" }],
        [/<=|>=|==|!=|<>|<|>|=|\+|-|\*|\/|%|\^/, "operator"],
        [/[()[\]{},.:]/, "delimiter"],
        [/[a-zA-Z_][a-zA-Z0-9_]*/, "identifier"],
      ],
      string: [
        [/[^\\"]+/, "string"],
        [/\\./, "string.escape"],
        [/"/, { token: "string.quote", bracket: "@close", next: "@pop" }],
      ],
    },
  });

  monaco.languages.setLanguageConfiguration("miniscriptplus", {
    comments: { lineComment: "#" },
    wordPattern: /(-?\d*\.\d\w*)|([^`~!@#$%^&*()\-+=\[\]{}\\|;:'\",.<>/?\s]+)/g,
    brackets: [["(", ")"], ["[", "]"], ["{", "}"]],
    autoClosingPairs: [
      { open: "(", close: ")" },
      { open: "[", close: "]" },
      { open: "{", close: "}" },
      { open: '"', close: '"', notIn: ["string", "comment"] },
    ],
    surroundingPairs: [
      { open: "(", close: ")" },
      { open: "[", close: "]" },
      { open: "{", close: "}" },
      { open: '"', close: '"' },
    ],
    indentationRules: {
      increaseIndentPattern: /^\s*(?:IF\b.*\bTHEN|WHILE\b.*|FOR\b.*|FUNCTION\b.*)$/i,
      decreaseIndentPattern: /^\s*(?:ELSE|END)\b/i,
      indentNextLinePattern: /^\s*ELSE\b/i,
      unIndentedLinePattern: /^\s*#.*$/,
    },
  });
  monaco.editor.defineTheme(DARK_EDITOR_THEME, {
    base: "vs-dark",
    inherit: true,
    rules: [
      { token: "comment", foreground: "86B778", fontStyle: "italic" },
      { token: "keyword", foreground: "C4B5FD", fontStyle: "bold" },
      { token: "keyword.control", foreground: "C4B5FD", fontStyle: "bold" },
      { token: "keyword.function", foreground: "67E8F9", fontStyle: "bold" },
      { token: "keyword.operator", foreground: "FDA4AF" },
      { token: "type.identifier", foreground: "7DD3FC" },
      { token: "number", foreground: "99F6E4" },
      { token: "string", foreground: "FDBA74" },
      { token: "operator", foreground: "E4E4E7" },
      { token: "constant", foreground: "93C5FD" },
      { token: "identifier", foreground: "F4F4F5" },
    ],
    colors: {
      "editor.background": "#111111",
      "editor.foreground": "#F4F4F5",
      "editorGutter.background": "#111111",
      "editorLineNumber.foreground": "#71717A",
      "editorLineNumber.activeForeground": "#D4D4D8",
      "editorCursor.foreground": "#FAFAFA",
      "editor.selectionBackground": "#14532D99",
      "editor.inactiveSelectionBackground": "#14532D66",
      "editor.lineHighlightBackground": "#26262680",
      "editorIndentGuide.background1": "#3F3F46",
      "editorIndentGuide.activeBackground1": "#71717A",
      "editorWidget.background": "#262626",
      "editorWidget.border": "#3F3F46",
      "input.background": "#171717",
      "input.border": "#52525B",
      "dropdown.background": "#262626",
      "dropdown.border": "#3F3F46",
      "list.hoverBackground": "#3F3F4680",
      "editorBracketMatch.background": "#3F3F4666",
      "editorBracketMatch.border": "#71717A",
      "editorSuggestWidget.selectedBackground": "#3F3F46",
    },
  });

  configuredMonacoInstances.add(monaco);
}
