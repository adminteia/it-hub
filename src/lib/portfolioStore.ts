import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { parsePortfolioData, type PortfolioData } from "@/lib/portfolio";

export interface StoredPortfolio {
  slug: string;
  data: PortfolioData;
  score: number;
  grade: string;
  createdAt: string | null;
}

export function createServiceRoleClient(): SupabaseClient | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return null;
  }

  return createClient(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}

export async function getPortfolioBySlug(
  slug: string,
): Promise<StoredPortfolio | null> {
  const supabase = createServiceRoleClient();
  if (!supabase) {
    return null;
  }

  const { data, error } = await supabase
    .from("portfolios")
    .select("slug, data, score, grade, created_at")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) {
    if (error) {
      console.error("Portfolio fetch failed", { code: error.code ?? "unknown" });
    }
    return null;
  }

  const parsed = parsePortfolioData(data.data);
  if (!parsed) {
    return null;
  }

  return {
    slug: data.slug,
    data: parsed,
    score: data.score,
    grade: data.grade,
    createdAt: data.created_at ?? null,
  };
}
