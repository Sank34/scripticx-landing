"use client";

import { useSyncExternalStore } from "react";
import { useLocale } from "next-intl";

const bindings = {
  platform: [
    ["K", "Caută în platformă", "Search the platform"],
    ["B", "Arată sau ascunde meniul lateral", "Toggle the sidebar"],
  ],
  code: [
    ["Shift+Enter", "Rulează codul în editor", "Run code in the editor"],
    ["Enter", "Trimite soluția la o problemă sau la concurs", "Submit a problem or contest solution"],
  ],
  menu: [
    ["P", "Probleme", "Problems"],
    ["L", "Clasament", "Leaderboard"],
    ["D", "Documentație", "Documentation"],
    ["H", "Panou principal", "Dashboard"],
    ["E", "Editor", "Editor"],
    ["V", "Editor live", "Live editor"],
    ["U", "Profil", "Profile"],
    ["S", "Setări", "Settings"],
    ["A", "Administrare (doar pentru administratori)", "Administration (admins only)"],
  ],
};

const subscribe = () => () => {};

export function ShortcutList({ scope }: { scope: keyof typeof bindings }) {
  const ro = useLocale() === "ro";
  const modifier = useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘" : "Ctrl",
    () => "Ctrl / ⌘",
  );

  return (
    <dl className="mt-4 divide-y border-y">
      {bindings[scope].map(([keys, romanian, english]) => (
        <div key={keys} className="flex items-center justify-between gap-3 py-3 text-sm">
          <dt>{ro ? romanian : english}</dt>
          <dd className="flex shrink-0 gap-1">
            {[modifier, ...keys.split("+")].map(key => (
              <kbd key={key} className="min-w-7 rounded-md border border-b-2 bg-[#f4faf7] px-1.5 text-center font-mono text-xs leading-6 text-[#124930]">{key}</kbd>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
