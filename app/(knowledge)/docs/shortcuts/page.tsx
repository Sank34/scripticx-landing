import { getLocale } from "next-intl/server";
import { ArticlePage } from "@/components/knowledge/ArticlePage";
import ContentEn from "@/content/docs/shortcuts.mdx";
import ContentRo from "@/content/ro/docs/shortcuts.mdx";
import { createKnowledgeArticleMetadata } from "@/lib/metadata";

const href = "/docs/shortcuts";

export async function generateMetadata() {
  return createKnowledgeArticleMetadata(href, await getLocale());
}

export default function GuidePage() {
  return <ArticlePage href={href} ContentEn={ContentEn} ContentRo={ContentRo} />;
}
