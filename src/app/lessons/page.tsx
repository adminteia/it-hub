import PageHeader from "@/components/PageHeader";
import LessonIndex from "@/components/LessonIndex";

export const metadata = {
  title: "Lessons",
  description:
    "Plain-English starter lessons for career changers moving from any industry into tech.",
};

export default function LessonsPage() {
  return (
    <div>
      <PageHeader
        title="Beginner Skill Lessons"
        description="Short, practical lessons for people moving into tech. Filter by track, read at your own pace, and mark lessons complete as you go."
        accent="var(--yellow)"
      />
      <LessonIndex />
    </div>
  );
}
