"use client";

import { usePathname } from "next/navigation";

export function KnowledgeContentTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div
      key={pathname}
      className="min-h-full motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
    >
      {children}
    </div>
  );
}
