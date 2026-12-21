import { getLocale } from "next-intl/server";
import { ArticlePage } from "@/components/knowledge/ArticlePage";
import ContentEn from "@/content/docs/education.mdx";
import ContentRo from "@/content/ro/docs/education.mdx";
import { createKnowledgeArticleMetadata } from "@/lib/metadata";

const href = "/docs/education";

export async function generateMetadata() {
  return createKnowledgeArticleMetadata(href, await getLocale());
}

export default function GuidePage() {
  return <ArticlePage href={href} ContentEn={ContentEn} ContentRo={ContentRo} />;
}
