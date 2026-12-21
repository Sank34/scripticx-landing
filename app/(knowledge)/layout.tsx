import type { ReactNode } from "react";

import { KnowledgeContentTransition } from "@/components/knowledge/KnowledgeContentTransition";
import { KnowledgeHeader } from "@/components/knowledge/KnowledgeHeader";
import { KnowledgeSidebar } from "@/components/knowledge/KnowledgeSidebar";

export default function KnowledgeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="sx-brand min-h-screen bg-background pt-16 text-foreground">
      <KnowledgeHeader />
      <div className="mx-auto flex min-h-[calc(100svh-7.5rem)] max-w-[96rem] items-start">
        <KnowledgeSidebar />
        <div className="min-w-0 flex-1 px-5 py-7 sm:px-8 lg:py-10 xl:px-12">
          <KnowledgeContentTransition>{children}</KnowledgeContentTransition>
        </div>
      </div>
    </div>
  );
}
