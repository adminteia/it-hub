import {
  isValidEmail,
  normalizeHttpUrl,
  PORTFOLIO_THEME_LABELS,
  type PortfolioData,
  type PortfolioTheme,
} from "@/lib/portfolio";

const THEME_STYLES: Record<
  PortfolioTheme,
  {
    wrap: string;
    card: string;
    pill: string;
    button: string;
    muted: string;
  }
> = {
  nxthop: {
    wrap: "bg-[#fdfbf3] text-[#14151a]",
    card: "rounded-[14px] border-[2.5px] border-[#14151a] bg-white shadow-[4px_4px_0_0_#14151a]",
    pill: "rounded-full border-2 border-[#14151a] bg-[#ffc53d] px-2.5 py-1 text-xs font-bold",
    button:
      "rounded-[10px] border-[2.5px] border-[#14151a] bg-[#5b8def] px-3 py-1.5 text-sm font-bold shadow-[3px_3px_0_0_#14151a]",
    muted: "text-[#55565f]",
  },
  minimal: {
    wrap: "bg-[#f7f8fa] text-[#111318]",
    card: "rounded-xl border border-[#d7dbe3] bg-white",
    pill: "rounded-full border border-[#d7dbe3] bg-[#e8eefc] px-2.5 py-1 text-xs font-bold",
    button: "rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-sm font-bold text-white",
    muted: "text-[#4b5563]",
  },
  studio: {
    wrap: "bg-[#12141a] text-[#f4f1e6]",
    card: "rounded-[14px] border-2 border-[#f4f1e6] bg-[#1b1e27] shadow-[4px_4px_0_0_#000]",
    pill: "rounded-full border-2 border-[#f4f1e6] bg-[#2a2e3a] px-2.5 py-1 text-xs font-bold",
    button:
      "rounded-[10px] border-2 border-[#f4f1e6] bg-[#ffc53d] px-3 py-1.5 text-sm font-bold text-[#14151a]",
    muted: "text-[#c5c2b6]",
  },
};

function SafeLink({
  href,
  children,
  className,
}: {
  href: string;
  children: string;
  className: string;
}) {
  return (
    <a href={href} className={className} rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function PortfolioSite({
  data,
  hosted = false,
}: {
  data: PortfolioData;
  hosted?: boolean;
}) {
  const theme = THEME_STYLES[data.theme];
  const previous = [data.previousRole, data.previousIndustry]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(" · ");
  const projects = data.projects.filter(
    (project) => project.title.trim() || project.summary.trim(),
  );
  const github = normalizeHttpUrl(data.github);
  const linkedin = normalizeHttpUrl(data.linkedin);
  const email = isValidEmail(data.email.trim().toLowerCase())
    ? data.email.trim().toLowerCase()
    : "";

  return (
    <div className={`${theme.wrap} rounded-[14px] p-4 sm:p-6`}>
      <article>
        <header className={`${theme.card} mb-4 p-5`}>
          <p className={`text-xs font-bold uppercase tracking-wide ${theme.muted}`}>
            {PORTFOLIO_THEME_LABELS[data.theme]}
            {hosted ? " · hosted on nxthop" : ""}
          </p>
          <h1 className="font-heading mt-2 text-3xl font-bold tracking-tight">
            {data.fullName || "Your name"}
          </h1>
          {data.headline ? <p className="mt-2 font-medium">{data.headline}</p> : null}
          {previous || data.targetRole ? (
            <p className={`mt-2 text-sm font-medium ${theme.muted}`}>
              {[previous && `From ${previous}`, data.targetRole && `Targeting ${data.targetRole}`]
                .filter(Boolean)
                .join(" · ")}
            </p>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            {email ? (
              <a href={`mailto:${email}`} className={theme.button}>
                {email}
              </a>
            ) : null}
            {github ? (
              <SafeLink href={github} className={theme.button}>
                GitHub
              </SafeLink>
            ) : null}
            {linkedin ? (
              <SafeLink href={linkedin} className={theme.button}>
                LinkedIn
              </SafeLink>
            ) : null}
          </div>
        </header>

        {data.bio ? (
          <section className={`${theme.card} mb-4 p-5`}>
            <h2 className="font-heading text-xl font-bold">About</h2>
            <p className={`mt-2 text-sm font-medium leading-6 ${theme.muted}`}>{data.bio}</p>
          </section>
        ) : null}

        {data.transferableSkills.length > 0 ? (
          <section className={`${theme.card} mb-4 p-5`}>
            <h2 className="font-heading text-xl font-bold">Transferable skills</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.transferableSkills.map((skill) => (
                <li key={skill} className={theme.pill}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {data.techSkills.length > 0 ? (
          <section className={`${theme.card} mb-4 p-5`}>
            <h2 className="font-heading text-xl font-bold">Tech skills</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.techSkills.map((skill) => (
                <li key={skill} className={theme.pill}>
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {data.certifications.length > 0 ? (
          <section className={`${theme.card} mb-4 p-5`}>
            <h2 className="font-heading text-xl font-bold">Certifications</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {data.certifications.map((cert) => (
                <li key={cert} className={theme.pill}>
                  {cert}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {projects.length > 0 ? (
          <section>
            <h2 className="font-heading mb-3 text-xl font-bold">Projects</h2>
            <div className="grid gap-4">
              {projects.map((project, index) => (
                <article key={`${project.title}-${index}`} className={`${theme.card} p-5`}>
                  <h3 className="font-heading text-lg font-bold">
                    {project.title || "Untitled project"}
                  </h3>
                  {project.summary ? (
                    <p className={`mt-2 text-sm font-medium ${theme.muted}`}>{project.summary}</p>
                  ) : null}
                  {project.techStack ? (
                    <p className={`mt-2 text-sm font-medium ${theme.muted}`}>
                      <strong>Stack:</strong> {project.techStack}
                    </p>
                  ) : null}
                  {project.impact ? (
                    <p className={`mt-2 text-sm font-medium ${theme.muted}`}>
                      <strong>Impact:</strong> {project.impact}
                    </p>
                  ) : null}
                  {normalizeHttpUrl(project.url) ? (
                    <p className="mt-3">
                      <SafeLink
                        href={normalizeHttpUrl(project.url) as string}
                        className="text-sm font-bold underline decoration-2 underline-offset-4"
                      >
                        View project
                      </SafeLink>
                    </p>
                  ) : null}
                </article>
              ))}
            </div>
          </section>
        ) : null}
      </article>
    </div>
  );
}
