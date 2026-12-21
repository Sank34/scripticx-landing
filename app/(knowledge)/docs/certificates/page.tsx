import { getLocale } from "next-intl/server";
import { ArticlePage } from "@/components/knowledge/ArticlePage";
import ContentEn from "@/content/docs/certificates.mdx";
import ContentRo from "@/content/ro/docs/certificates.mdx";
import { createKnowledgeArticleMetadata } from "@/lib/metadata";

const href = "/docs/certificates";

export async function generateMetadata() {
  return createKnowledgeArticleMetadata(href, await getLocale());
}

export default function GuidePage() {
  return <ArticlePage href={href} ContentEn={ContentEn} ContentRo={ContentRo} />;
}
