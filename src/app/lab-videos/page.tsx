import PageHeader from "@/components/PageHeader";
import { labVideos } from "@/data/labVideos";

export const metadata = {
  title: "Lab Videos | IT Launchpad",
};

export default function LabVideosPage() {
  return (
    <div>
      <PageHeader
        title="Lab Videos"
        description="Walkthroughs of hands-on labs — upload to YouTube or Vimeo as unlisted, then embed them here."
        accent="var(--green)"
      />

      {labVideos.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-border p-10 text-center">
          <p className="font-heading font-bold">No videos yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm font-medium text-muted">
            Upload a lab walkthrough to YouTube or Vimeo as{" "}
            <span className="font-bold">unlisted</span>, then add it to{" "}
            <code className="doodle-pill bg-surface px-1.5 py-0.5 text-xs">
              src/data/labVideos.ts
            </code>{" "}
            with its title, description, and embed URL.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2">
          {labVideos.map((video) => (
            <div key={video.id} className="doodle-card overflow-hidden">
              <div className="aspect-video w-full border-b-2 border-border">
                <iframe
                  src={video.embedUrl}
                  title={video.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
              <div className="p-4">
                <div className="mb-1 flex items-center justify-between gap-2">
                  <h3 className="font-heading font-bold">{video.title}</h3>
                  <span
                    className="doodle-pill px-2.5 py-1 text-xs font-bold"
                    style={{ background: "var(--green)" }}
                  >
                    {video.topic}
                  </span>
                </div>
                <p className="text-sm font-medium text-muted">{video.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
