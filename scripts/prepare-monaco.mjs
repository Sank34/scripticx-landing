import { cp } from "node:fs/promises";

// Use the same local AMD distribution as the ScripticX editor.
await cp("node_modules/monaco-editor/min/vs", "public/monaco/vs", { recursive: true });
