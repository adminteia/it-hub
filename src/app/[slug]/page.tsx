import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PathPageView from "@/components/paths/PathPageView";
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
    title: `${page.name} path`,
    description: page.intro,
  };
}

export default async function PathRoutePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!isPathPageSlug(slug)) notFound();
  const page = getPathPage(slug);
  if (!page) notFound();
  return <PathPageView page={page} />;
}
