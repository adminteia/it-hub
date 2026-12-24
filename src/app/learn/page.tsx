import LearnBrowser from "@/components/LearnBrowser";

export const metadata = {
  title: "Learn",
  description:
    "Free lessons, cert study guides, practice questions, and labeled training resources for nine IT paths.",
};

export default async function LearnPage({
  searchParams,
}: {
  searchParams: Promise<{ path?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.path;
  const initialPath = Array.isArray(raw) ? raw[0] ?? null : raw ?? null;

  return <LearnBrowser initialPath={initialPath} />;
}
