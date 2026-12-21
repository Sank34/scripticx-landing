import { getLocale } from "next-intl/server";
import { ArticlePage } from "@/components/knowledge/ArticlePage";
import ContentEn from "@/content/docs/miniscript-strings.mdx";
import ContentRo from "@/content/ro/docs/miniscript-strings.mdx";
import { createKnowledgeArticleMetadata } from "@/lib/metadata";

const href = "/docs/miniscript-strings";

export async function generateMetadata() {
  return createKnowledgeArticleMetadata(href, await getLocale());
}

export default function GuidePage() {
  return <ArticlePage href={href} ContentEn={ContentEn} ContentRo={ContentRo} />;
}
