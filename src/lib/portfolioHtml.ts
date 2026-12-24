import {
  isValidEmail,
  normalizeHttpUrl,
  PORTFOLIO_THEME_LABELS,
  type PortfolioData,
  type PortfolioTheme,
} from "@/lib/portfolio";

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function escapeAttr(value: string): string {
  return escapeHtml(value);
}

export function safeHttpUrl(value: string): string | null {
  const normalized = normalizeHttpUrl(value);
  return normalized ? normalized : null;
}

function themeCss(theme: PortfolioTheme): string {
  if (theme === "minimal") {
    return `
      :root {
        --bg: #f7f8fa;
        --surface: #ffffff;
        --ink: #111318;
        --muted: #4b5563;
        --line: #d7dbe3;
        --accent: #1d4ed8;
        --chip: #e8eefc;
        --shadow: none;
        --radius: 12px;
        --font: "Segoe UI", system-ui, sans-serif;
        --heading: "Segoe UI", system-ui, sans-serif;
      }
      body { background: var(--bg); }
      .card { border: 1px solid var(--line); box-shadow: none; }
      .pill { border: 1px solid var(--line); background: var(--chip); }
      a.button { background: var(--accent); color: #fff; border: 0; }
    `;
  }

  if (theme === "studio") {
    return `
      :root {
        --bg: #12141a;
        --surface: #1b1e27;
        --ink: #f4f1e6;
        --muted: #c5c2b6;
        --line: #f4f1e6;
        --accent: #ffc53d;
        --chip: #2a2e3a;
        --shadow: 4px 4px 0 0 #000;
        --radius: 14px;
        --font: "Trebuchet MS", "Segoe UI", sans-serif;
        --heading: "Trebuchet MS", "Segoe UI", sans-serif;
      }
      body { background: var(--bg); color: var(--ink); }
      .card { border: 2px solid var(--line); box-shadow: var(--shadow); }
      .pill { border: 2px solid var(--line); background: var(--chip); }
      a.button { background: var(--accent); color: #14151a; border: 2px solid var(--line); }
    `;
  }

  return `
    :root {
      --bg: #fdfbf3;
      --surface: #ffffff;
      --ink: #14151a;
      --muted: #55565f;
      --line: #14151a;
      --accent: #5b8def;
      --chip: #ffc53d;
      --shadow: 4px 4px 0 0 #14151a;
      --radius: 14px;
      --font: "Plus Jakarta Sans", "Segoe UI", sans-serif;
      --heading: "Space Grotesk", "Segoe UI", sans-serif;
    }
    body {
      background-color: var(--bg);
      background-image: radial-gradient(var(--line) 1px, transparent 1px);
      background-size: 28px 28px;
    }
    .card { border: 2.5px solid var(--line); box-shadow: var(--shadow); }
    .pill { border: 2px solid var(--line); background: var(--chip); }
    a.button { background: var(--accent); color: #14151a; border: 2.5px solid var(--line); box-shadow: 3px 3px 0 0 #14151a; }
  `;
}

function renderList(items: string[]): string {
  if (items.length === 0) {
    return "";
  }
  return `<ul class="chips">${items
    .map((item) => `<li class="pill">${escapeHtml(item)}</li>`)
    .join("")}</ul>`;
}

function renderLink(href: string, label: string): string {
  const safe = safeHttpUrl(href);
  if (!safe) {
    return "";
  }
  return `<a class="button" href="${escapeAttr(safe)}" rel="noopener noreferrer">${escapeHtml(label)}</a>`;
}

export function generatePortfolioHtml(data: PortfolioData): string {
  const name = escapeHtml(data.fullName || "Portfolio");
  const headline = escapeHtml(data.headline);
  const bio = escapeHtml(data.bio);
  const previous = [data.previousRole, data.previousIndustry]
    .map((value) => value.trim())
    .filter(Boolean)
    .join(" · ");
  const themeLabel = PORTFOLIO_THEME_LABELS[data.theme];
  const email = data.email.trim().toLowerCase();
  const emailLink = isValidEmail(email)
    ? `<a class="button" href="mailto:${escapeAttr(email)}">${escapeHtml(email)}</a>`
    : "";

  const projects = data.projects
    .filter((project) => project.title.trim() || project.summary.trim())
    .map((project) => {
      const url = safeHttpUrl(project.url);
      const link = url
        ? `<p><a href="${escapeAttr(url)}" rel="noopener noreferrer">View project</a></p>`
        : "";
      return `
        <article class="card project">
          <h3>${escapeHtml(project.title || "Untitled project")}</h3>
          ${project.summary ? `<p>${escapeHtml(project.summary)}</p>` : ""}
          ${project.techStack ? `<p class="meta"><strong>Stack:</strong> ${escapeHtml(project.techStack)}</p>` : ""}
          ${project.impact ? `<p class="meta"><strong>Impact:</strong> ${escapeHtml(project.impact)}</p>` : ""}
          ${link}
        </article>
      `;
    })
    .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${name} · Portfolio</title>
  <meta name="description" content="${escapeAttr(data.headline || `${data.fullName} portfolio`)}" />
  <style>
    ${themeCss(data.theme)}
    * { box-sizing: border-box; }
    body {
      margin: 0;
      color: var(--ink);
      font-family: var(--font);
      line-height: 1.55;
    }
    main {
      width: min(920px, calc(100% - 2rem));
      margin: 0 auto;
      padding: 2.5rem 0 4rem;
    }
    h1, h2, h3 { font-family: var(--heading); line-height: 1.2; margin: 0 0 0.6rem; }
    h1 { font-size: clamp(2rem, 5vw, 3rem); }
    h2 { font-size: 1.35rem; margin-top: 0; }
    p { margin: 0 0 0.8rem; }
    .muted { color: var(--muted); }
    .card {
      background: var(--surface);
      border-radius: var(--radius);
      padding: 1.25rem 1.35rem;
      margin: 0 0 1rem;
    }
    .hero { margin-bottom: 1.25rem; }
    .chips {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0.75rem 0 0;
    }
    .pill {
      border-radius: 999px;
      padding: 0.25rem 0.7rem;
      font-size: 0.85rem;
      font-weight: 700;
    }
    .actions { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1rem; }
    a { color: inherit; }
    a.button {
      display: inline-block;
      text-decoration: none;
      font-weight: 700;
      border-radius: 10px;
      padding: 0.45rem 0.8rem;
    }
    .meta { color: var(--muted); }
    .project h3 { font-size: 1.1rem; }
    footer { margin-top: 2rem; color: var(--muted); font-size: 0.9rem; }
    @media (max-width: 640px) {
      main { width: min(920px, calc(100% - 1.25rem)); padding-top: 1.5rem; }
    }
  </style>
</head>
<body>
  <main>
    <header class="card hero">
      <p class="muted">${escapeHtml(themeLabel)}</p>
      <h1>${name}</h1>
      ${headline ? `<p>${headline}</p>` : ""}
      ${
        previous || data.targetRole
          ? `<p class="muted">${escapeHtml(
              [previous && `From ${previous}`, data.targetRole && `Targeting ${data.targetRole}`]
                .filter(Boolean)
                .join(" · "),
            )}</p>`
          : ""
      }
      <div class="actions">
        ${emailLink}
        ${renderLink(data.github, "GitHub")}
        ${renderLink(data.linkedin, "LinkedIn")}
      </div>
    </header>

    ${
      bio
        ? `<section class="card"><h2>About</h2><p>${bio}</p></section>`
        : ""
    }

    ${
      data.transferableSkills.length
        ? `<section class="card"><h2>Transferable skills</h2>${renderList(data.transferableSkills)}</section>`
        : ""
    }

    ${
      data.techSkills.length
        ? `<section class="card"><h2>Tech skills</h2>${renderList(data.techSkills)}</section>`
        : ""
    }

    ${
      data.certifications.length
        ? `<section class="card"><h2>Certifications</h2>${renderList(data.certifications)}</section>`
        : ""
    }

    ${
      projects
        ? `<section><h2>Projects</h2>${projects}</section>`
        : ""
    }

    <footer>Built as a standalone portfolio page. Host this file anywhere.</footer>
  </main>
</body>
</html>
`;
}

export function portfolioDownloadFilename(data: PortfolioData, slug?: string): string {
  const base = (slug || data.fullName || "portfolio")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return `${base || "portfolio"}-index.html`;
}
