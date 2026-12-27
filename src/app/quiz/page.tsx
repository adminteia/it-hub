import QuizClient from "@/components/QuizClient";

export const metadata = {
  title: "2-minute quiz",
  description:
    "A free 2-minute quiz that matches career changers to one of nine IT paths.",
};

export default async function QuizPage({
  searchParams,
}: {
  searchParams: Promise<{ background?: string | string[] }>;
}) {
  const params = await searchParams;
  const raw = params.background;
  const background = Array.isArray(raw) ? (raw[0] ?? null) : (raw ?? null);

  return <QuizClient initialBackground={background} />;
}
