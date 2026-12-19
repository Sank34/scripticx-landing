"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import colors from "@/public/brand/colors.json";

export function Colors({ romanian }: { romanian: boolean }) {
  const [copied, setCopied] = useState("");
  useEffect(() => {
    if (!copied) return;
    const timeout = window.setTimeout(() => setCopied(""), 2000);
    return () => window.clearTimeout(timeout);
  }, [copied]);

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setCopied(hex);
    } catch {
      setCopied("error");
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {Object.entries(colors).map(([name, hex]) => (
          <button key={name} onClick={() => copy(hex)}
            aria-label={(romanian ? "Copiază " : "Copy ") + name + " " + hex}
            className="group cursor-pointer rounded-xl border p-4 text-left last:max-sm:col-span-2 hover:border-current"
            style={{ backgroundColor: hex, color: name === "Ink" ? "#ffffff" : colors.Ink }}>
            <span className="flex items-center justify-between gap-1 font-semibold">
              {name}{copied === hex ? <Check className="size-4" /> : <Copy className="size-4" />}
            </span>
            <span className="mt-14 block font-mono text-sm select-text group-hover:underline sm:mt-24">{hex}</span>
          </button>
        ))}
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm text-muted-foreground">
        {copied === "error" ? (romanian ? "Selectează codul și copiază-l manual." : "Select the code and copy it manually.")
          : copied && (romanian ? `Ai copiat ${copied}.` : `Copied ${copied}.`)}
      </p>
    </div>
  );
}
