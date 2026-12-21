"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type LiveConsolePanelProps = {
  inputPlaceholder: string;
  inputPrompt: string;
  inputValue: string;
  noOutputLabel: string;
  okLabel: string;
  onInputValueChange: (value: string) => void;
  onSubmitInput: () => void;
  output: string[];
  title: string;
  waitingInput: string | null;
};

export function LiveConsolePanel({
  inputPlaceholder,
  inputPrompt,
  inputValue,
  noOutputLabel,
  okLabel,
  onInputValueChange,
  onSubmitInput,
  output,
  title,
  waitingInput,
}: LiveConsolePanelProps) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="border-b bg-muted/60 px-3 py-1 text-xs font-medium text-muted-foreground">
        {title}
      </div>

      <div role="log" aria-label={title} className="flex-1 overflow-auto bg-zinc-950 px-4 py-1.5 font-mono text-sm break-words whitespace-pre-wrap text-emerald-300">
        {output.length === 0 ? (
          <div className="text-zinc-400">{waitingInput ? null : noOutputLabel}</div>
        ) : (
          output.map((line, index) => <div key={`${line}-${index}`}>{line}</div>)
        )}
      </div>

      {waitingInput && (
        <div className="border-t bg-background px-3 py-1">
          <div className="mb-2 text-xs font-medium text-muted-foreground">
            {inputPrompt} {waitingInput}
          </div>
          <div className="flex gap-2">
            <Input
              aria-label={inputPrompt + " " + waitingInput}
              value={inputValue}
              onChange={(event) => onInputValueChange(event.target.value)}
              placeholder={inputPlaceholder}
              onKeyDown={(event) => {
                if (event.key === "Enter") onSubmitInput();
              }}
            />
            <Button size="sm" onClick={onSubmitInput}>
              {okLabel}
            </Button>
          </div>
        </div>
      )}

    </div>
  );
}
