"use client";

import { useRef, useState } from "react";
import Editor, { loader, type OnMount } from "@monaco-editor/react";
import { Eraser, FileCode2, FileDown, Files, Play, Search, StepForward, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { parseLine } from "@/lib/platform/miniscript/compiler";
import { MiniScriptRuntime } from "@/lib/platform/miniscript/runtime";
import { parseMiniScriptInput } from "@/lib/platform/miniscript/input";
import { Guide, type SceneProps } from "./Guide";
import { configureMiniScriptMonaco, DARK_EDITOR_THEME } from "./monaco";
import { LiveConsolePanel } from "./LiveConsolePanel";

loader.config({ paths: { vs: "/monaco/vs" } });

const initial = { output: [] as string[], variables: {}, line: 0, input: null as string | null };
const sample = "n = 2048\ntotal = 0\n\nWHILE n > 0\n  total = total + n % 10\n  n = n DIV 10\nEND\n\nPRINT total";
const examples = {
  "main.msp": sample,
  "input.msp": sample.replace("n = 2048", "INPUT n"),
};
type Filename = keyof typeof examples;

function session(source: string) {
  if (source.length > 8000) throw new Error("Demo limit: 8000");
  return { runtime: new MiniScriptRuntime(), program: source.split("\n").map(parseLine) };
}

export default function EditorScene({ locale, playing, manual, onEnd, nextTarget }: SceneProps) {
  const ro = locale === "ro";
  const editor = useRef<Parameters<OnMount>[0] | null>(null);
  const current = useRef<ReturnType<typeof session> | null>(null);
  const [ready, setReady] = useState(false);
  const [result, setResult] = useState(initial);
  const [input, setInput] = useState("");
  const stepping = useRef(false);
  const files = useRef({ ...examples });
  const [file, setFile] = useState<Filename>("main.msp");
  const [explorer, setExplorer] = useState(true);
  const [debug, setDebug] = useState(false);
  const [line, setLine] = useState(1);
  const [wide, setWide] = useState(false);
  const title = ro ? "Suma cifrelor" : "Sum of digits";

  function selectFile(next: Filename) {
    if (!editor.current || file === next) return;
    files.current[file] = editor.current.getValue();
    editor.current.setValue(files.current[next]);
    setDebug(false);
    setFile(next);
  }

  function download() {
    if (!editor.current) return;
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([editor.current.getValue()], { type: "text/plain" }));
    link.download = file;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }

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
      setDebug(single && !next.input);
    } catch (error) {
      setDebug(false);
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
    <div className="flex h-[32rem] min-w-0 flex-col text-foreground">
      <div className="flex h-14 shrink-0 items-center justify-between gap-1 border-b px-2 sm:px-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-sm">
            <span className="font-semibold leading-tight">{title}</span>
            <span className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
              <span className="size-1.5 rounded-full bg-emerald-500" />Local
            </span>
          </div>
          <div className="hidden text-[11px] text-muted-foreground min-[400px]:block">{file}</div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button data-aim="step" disabled={!ready || !!result.input} onClick={() => execute(true)}
            variant="outline" className="h-11 cursor-pointer px-2 md:h-8 md:px-3" aria-label={ro ? "Pas" : "Step"}>
            <StepForward /><span className="hidden sm:inline">{ro ? "Pas" : "Step"}</span>
          </Button>
          <Button data-aim="run" disabled={!ready || !!result.input} onClick={() => execute(false)}
            className="h-11 cursor-pointer px-2 md:h-8 md:px-3"><Play />{ro ? "Rulează" : "Run"}</Button>
          <Button size="icon" variant="outline" disabled={!ready} onClick={download} className="size-11 cursor-pointer md:size-8"
            aria-label={ro ? "Descarcă fișierul" : "Download file"} title={ro ? "Descarcă fișierul" : "Download file"}><FileDown /></Button>
        </div>
      </div>
      <div className="flex min-h-0 flex-1">
        <div className="hidden w-11 flex-col items-center gap-1 border-r bg-muted/30 pt-1 lg:flex">
          <Button size="icon" variant={explorer ? "secondary" : "ghost"} onClick={() => setExplorer(!explorer)}
            className="cursor-pointer" aria-label="Explorer" aria-expanded={explorer}><Files /></Button>
          <Button size="icon" variant="ghost" onClick={() => editor.current?.getAction("actions.find")?.run()}
            className="cursor-pointer" aria-label={ro ? "Caută în cod" : "Find in file"}><Search /></Button>
          <Button size="icon" variant="ghost" onClick={() => execute(false)} disabled={!ready || !!result.input}
            className="cursor-pointer" aria-label={ro ? "Rulează fișierul" : "Run file"}><Play /></Button>
        </div>
        {explorer && <div className="hidden w-[10.5rem] border-r lg:block xl:w-48">
          <div className="flex h-9 items-center border-b px-3 text-xs font-medium">Explorer</div>
          {(Object.keys(examples) as Filename[]).map(name => (
            <button type="button" className="flex h-9 w-full cursor-pointer items-center gap-2 px-3 text-xs hover:bg-muted/50 aria-pressed:bg-muted"
              key={name} onClick={() => selectFile(name)} aria-pressed={file === name}>
              <FileCode2 className="size-4 text-muted-foreground" />{name}
              <span className="ml-auto text-[10px] text-muted-foreground">MSP</span>
            </button>
          ))}
        </div>}
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex shrink-0 border-b bg-muted/25 text-xs">
            {(Object.keys(examples) as Filename[]).map(name => (
              <button type="button" key={name} onClick={() => selectFile(name)} aria-pressed={file === name}
                className="flex h-11 cursor-pointer items-center gap-2 border-t-2 border-t-transparent border-r px-3 text-muted-foreground hover:text-white aria-pressed:border-t-white aria-pressed:bg-background aria-pressed:text-white md:h-9">
                <FileCode2 className="size-3.5" />{name}
              </button>
            ))}
          </div>
          <div className="relative min-h-0 min-w-0 flex-1 bg-[#111] py-2">
            <span data-aim="source" className="pointer-events-none absolute inset-x-0 inset-y-2" />
            <Editor height="100%" defaultLanguage="miniscriptplus" defaultValue={sample}
              beforeMount={configureMiniScriptMonaco} theme={DARK_EDITOR_THEME}
              loading={<pre className="self-start px-4 font-mono text-sm leading-[22px]">{sample}</pre>}
              onMount={instance => {
                editor.current = instance;
                instance.onDidChangeCursorPosition(event => setLine(event.position.lineNumber));
                setWide(instance.getLayoutInfo().width >= 540);
                instance.onDidLayoutChange(({ width }) => setWide(width >= 540));
                setReady(true);
              }}
              onChange={reset}
              options={{
                ariaLabel: ro ? "Editor MiniScript+" : "MiniScript+ editor",
                fontSize: 14, lineHeight: 22,
                fontFamily: "JetBrains Mono, SFMono-Regular, Consolas, Liberation Mono, monospace",
                minimap: { enabled: wide, maxColumn: 46 }, scrollBeyondLastLine: false,
                lineNumbersMinChars: 3, folding: false, tabSize: 2,
                bracketPairColorization: { enabled: true },
                guides: { bracketPairs: true, indentation: true },
                tabFocusMode: true, scrollbar: { alwaysConsumeMouseWheel: false },
                automaticLayout: true, wordWrap: "on", renderLineHighlight: "line",
              }} />
          </div>
          <div className="flex h-11 shrink-0 items-center gap-1 border-y px-1 text-xs md:h-9">
            {[false, true].map(isDebug => (
              <button type="button" key={String(isDebug)} aria-pressed={debug === isDebug}
                className="h-full cursor-pointer px-3 text-muted-foreground hover:text-white aria-pressed:font-medium aria-pressed:text-white"
                onClick={() => setDebug(isDebug)}>{isDebug ? "Debugger" : "Output"}</button>
            ))}
            <Button disabled={!ready} variant="ghost" size="icon" className="ml-auto cursor-pointer" onClick={reset}
              aria-label={ro ? "Golește consola" : "Clear console"}><Eraser /></Button>
          </div>
          <div data-aim="output" className="h-[9rem] min-w-0 shrink-0 overflow-auto md:h-[8rem]">
            {debug ? (
              <div className="grid grid-cols-2 gap-3 p-3 text-xs">
                <div className="rounded-lg bg-muted/60 p-3">
                  <p className="text-muted-foreground">{ro ? "Linia executată" : "Last executed line"}</p>
                  <p className="font-mono text-sm">{result.line}</p>
                  <p className="mt-1 text-muted-foreground">{ro ? "Variabile" : "Variables"} · {Object.keys(result.variables).length}</p>
                </div>
                <pre className="overflow-auto p-2 text-emerald-300">{JSON.stringify(result.variables, null, 2)}</pre>
              </div>
            ) : (
              <LiveConsolePanel output={result.output}
                title={ro ? "Consolă" : "Console"} noOutputLabel={ro ? "Niciun rezultat încă" : "No output yet"}
                waitingInput={result.input} inputPrompt={ro ? "Introdu o valoare pentru" : "Enter a value for"}
                inputPlaceholder={ro ? "Valoare" : "Value"} okLabel="OK" inputValue={input}
                onInputValueChange={setInput} onSubmitInput={() => execute(stepping.current, input)} />
            )}
          </div>
          <div className="hidden h-7 shrink-0 items-center gap-3 border-t bg-muted/40 px-3 text-[11px] text-muted-foreground md:flex">
            <Terminal className="size-3.5" />{title}
            <span className="ml-auto">Ln {line}</span><span>{ro ? "2 spații" : "2 spaces"}</span>MiniScript+
          </div>
        </div>
      </div>
      {!manual && <Guide playing={playing} ready={ready} nextTarget={nextTarget} onEnd={onEnd} duration={15100} cues={[
        { at: 1500, target: "run", action: () => execute(false) },
        { at: 2630, target: "output", offset: [.12, .45] },
        { at: 4250, target: "source", position: () => position(1, 5),
          action: () => editor.current?.setSelection({ startLineNumber: 1, startColumn: 5, endLineNumber: 1, endColumn: 9 }) },
        ...Array.from("12345", (letter, i) => ({
          at: 4830 + i * 145, target: "source", silent: true,
          position: () => position(1, 5 + i), action: () => edit(1, 5 + i, i ? 5 + i : 9, letter),
        })),
        ...[7000, 7700, 8300, 8900, 9550].map(at => ({ at, target: "step", action: () => execute(true) })),
        { at: 11250, target: "output", offset: [.59, .54] },
        { at: 12400, target: "run", action: () => execute(false) },
        { at: 13400, target: "output", offset: [.1, .47] },
      ]} />}
    </div>
  );
}
