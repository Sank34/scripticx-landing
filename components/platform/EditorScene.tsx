"use client";

import { useRef, useState } from "react";
import Editor, { loader, type OnMount } from "@monaco-editor/react";
import { FileCode2, Play, RotateCcw, StepForward } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseLine } from "@/lib/platform/miniscript/compiler";
import { MiniScriptRuntime } from "@/lib/platform/miniscript/runtime";
import { parseMiniScriptInput } from "@/lib/platform/miniscript/input";
import { Guide, type SceneProps } from "./Guide";
import { configureMiniScriptMonaco, DARK_EDITOR_THEME } from "./monaco";
import { LiveConsolePanel } from "./LiveConsolePanel";

loader.config({ paths: { vs: "/monaco/vs" } });

const initial = { output: [] as string[], variables: {}, line: 0, input: null as string | null };
const sample = "n = 5\ntotal = 0\n\nFOR i FROM 1 TO n\n  total = total + i\nEND\n\nPRINT total";

function session(source: string) {
  if (source.length > 8000) throw new Error("Demo limit: 8000");
  return { runtime: new MiniScriptRuntime(), program: source.split("\n").map(parseLine) };
}

export default function EditorScene({ locale, playing, manual, onEnd }: SceneProps) {
  const ro = locale === "ro";
  const editor = useRef<Parameters<OnMount>[0] | null>(null);
  const current = useRef<ReturnType<typeof session> | null>(null);
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(initial);
  const [input, setInput] = useState("");
  const stepping = useRef(false);
  const trace = '  PRINT i + " -> " + total';

  function reset() {
    current.current = null;
    setResult(initial);
    setInput("");
  }

  function execute(single: boolean, value?: string) {
    if (!editor.current) return;
    try {
      let next = { ...result, input: null as string | null };
      if (!current.current || (!single && value === undefined)) {
        current.current = session(editor.current.getValue());
        next = initial;
      }
      const { runtime, program } = current.current;
      if (value !== undefined && result.input) {
        runtime.setVariable(result.input, parseMiniScriptInput(value));
        runtime.advanceLine();
        setInput("");
      }
      stepping.current = single;
      do {
        const step = runtime.step(program);
        if (!step) {
          current.current = null;
          break;
        }
        next = {
          line: step.executedLine,
          variables: step.variables,
          output: step.output === null ? next.output : [...next.output, String(step.output)],
          input: step.inputRequest ?? null,
        };
        if (single) {
          editor.current.setPosition({ lineNumber: next.line, column: 1 });
          editor.current.revealLineInCenterIfOutsideViewport(next.line);
        }
      } while (!single && !next.input);
      setResult(next);
    } catch (error) {
      current.current = null;
      setResult({ ...initial, output: [error instanceof Error ? error.message : String(error)] });
    }
  }

  function position(lineNumber: number, column: number) {
    const point = editor.current?.getScrolledVisiblePosition({ lineNumber, column });
    if (point) return { x: point.left + 4, y: point.top + point.height / 2 };
  }

  function edit(line: number, from: number, to: number, text: string) {
    editor.current?.executeEdits("tour", [{
      range: { startLineNumber: line, startColumn: from, endLineNumber: line, endColumn: to }, text,
    }]);
    editor.current?.setPosition({ lineNumber: line, column: from + text.length });
  }

  return (
    <div className="dark bg-background text-foreground">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b px-3 py-2 sm:px-5">
        <span className="flex items-center gap-2 font-mono text-sm">
          <FileCode2 className="size-4 text-emerald-300" />{ro ? "suma.msp" : "sum.msp"}
        </span>
        <div className="flex gap-1.5">
          <Button data-aim="step" disabled={!ready || !!result.input} onClick={() => execute(true)}
            variant="outline" className="min-h-11 cursor-pointer px-2 sm:px-4" aria-label={ro ? "Pas" : "Step"}>
            <StepForward /><span className="hidden sm:inline">{ro ? "Pas" : "Step"}</span>
          </Button>
          <Button disabled={!ready} variant="ghost" size="icon" className="size-11 cursor-pointer" onClick={reset}
            aria-label={ro ? "Golește consola" : "Clear console"}><RotateCcw /></Button>
          <Button data-aim="run" disabled={!ready || !!result.input} onClick={() => execute(false)}
            className="min-h-11 cursor-pointer px-3 sm:px-5"><Play />{ro ? "Rulează" : "Run"}</Button>
        </div>
      </div>
      <div className="grid min-w-0 md:h-[25rem] md:grid-cols-[1.65fr_1fr]">
        <div className="relative min-w-0 bg-[#111] py-3 max-md:h-60">
          <span data-aim="source" className="pointer-events-none absolute inset-x-0 inset-y-3" />
          <Editor height="100%" defaultLanguage="miniscriptplus" defaultValue={sample}
            beforeMount={configureMiniScriptMonaco} theme={DARK_EDITOR_THEME}
            loading={<pre className="self-start px-4 font-mono text-sm leading-[22px]">{sample}</pre>}
            onMount={instance => { editor.current = instance; setReady(true); }}
            onChange={reset}
            options={{
              ariaLabel: ro ? "Editor MiniScript+" : "MiniScript+ editor",
              fontSize: 14, lineHeight: 22,
              fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, Liberation Mono, monospace",
              minimap: { enabled: false }, scrollBeyondLastLine: false,
              lineNumbersMinChars: 3, folding: false, tabSize: 2,
              bracketPairColorization: { enabled: true },
              guides: { bracketPairs: true, indentation: true },
              tabFocusMode: true, scrollbar: { alwaysConsumeMouseWheel: false },
              automaticLayout: true, wordWrap: "on", renderLineHighlight: "line",
            }} />
        </div>
        <div data-aim="output" className="min-h-0 min-w-0 overflow-hidden border-t max-md:h-56 md:border-t-0 md:border-l">
          <LiveConsolePanel locale={locale} executedLine={result.line} variables={result.variables} output={result.output}
            title={ro ? "Consolă" : "Console"} noOutputLabel={ro ? "Niciun rezultat încă" : "No output yet"}
            waitingInput={result.input} inputPrompt={ro ? "Introdu o valoare pentru" : "Enter a value for"}
            inputPlaceholder={ro ? "Valoare" : "Value"} okLabel="OK" inputValue={input}
            onInputValueChange={setInput} onSubmitInput={() => execute(stepping.current, input)} />
        </div>
      </div>
      {!manual && <Guide playing={playing} ready={ready} onEnd={onEnd} duration={14200} cues={[
        { at: 1450, target: "run", action: () => execute(false) },
        { at: 2550, target: "output", offset: [.22, .21] },
        { at: 4100, target: "source", position: () => position(1, 5), action: () => edit(1, 5, 6, "8") },
        { at: 5400, target: "source", position: () => position(6, 1), action: () => edit(6, 1, 1, "\n") },
        ...Array.from(trace, (letter, i) => ({
          at: 5600 + i * 75, target: "source", silent: true,
          position: () => position(6, i + 1), action: () => edit(6, i + 1, i + 1, letter),
        })),
        { at: 8700, target: "step", action: () => execute(true) },
        { at: 9400, target: "step", action: () => execute(true) },
        { at: 10700, target: "run", action: () => execute(false) },
        { at: 12000, target: "output", offset: [.35, .43] },
      ]} />}
    </div>
  );
}
