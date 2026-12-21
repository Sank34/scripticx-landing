import { getLocale } from "next-intl/server";
import { ArticlePage } from "@/components/knowledge/ArticlePage";
import ContentEn from "@/content/docs/navigation.mdx";
import ContentRo from "@/content/ro/docs/navigation.mdx";
import { createKnowledgeArticleMetadata } from "@/lib/metadata";

const href = "/docs/navigation";

export async function generateMetadata() {
  return createKnowledgeArticleMetadata(href, await getLocale());
}

export default function GuidePage() {
  return <ArticlePage href={href} ContentEn={ContentEn} ContentRo={ContentRo} />;
}
