import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PathPage from "@/components/path/PathPage";
import {
  getPathPage,
  isPathPageSlug,
  PATH_PAGE_SLUGS,
} from "@/data/pathPages";

export const dynamicParams = false;

export function generateStaticParams() {
  return PATH_PAGE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = getPathPage(slug);
  if (!page) return { title: "Path not found" };
  return {
    title: `${page.title} path`,
    description: page.intro,
  };
}

export default async function PathDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isPathPageSlug(slug)) notFound();
  const page = getPathPage(slug);
  if (!page) notFound();
  return <PathPage page={page} />;
}
