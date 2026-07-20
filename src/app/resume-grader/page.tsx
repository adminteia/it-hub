import PageHeader from "@/components/PageHeader";
import ResumeGraderForm from "@/components/ResumeGraderForm";

export const metadata = {
  title: "Resume Grader | IT Launchpad",
};

export default function ResumeGraderPage() {
  return (
    <div>
      <PageHeader
        title="Resume Grader"
        description="Paste your resume text and get an instant checklist-based score, plus specific fixes."
        accent="var(--purple)"
      />
      <ResumeGraderForm />
    </div>
  );
}
