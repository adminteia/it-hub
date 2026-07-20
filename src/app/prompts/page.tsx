import PageHeader from "@/components/PageHeader";
import PromptBrowser from "@/components/PromptBrowser";
import { prompts } from "@/data/prompts";

export const metadata = {
  title: "Interview Prompts | IT Launchpad",
};

export default function PromptsPage() {
  return (
    <div>
      <PageHeader
        title="Interview Prompt Database"
        description="Copy a prompt into ChatGPT or Claude to run a mock interview. Filter by category or search for a topic."
        accent="var(--blue)"
      />
      <PromptBrowser prompts={prompts} />
    </div>
  );
}
