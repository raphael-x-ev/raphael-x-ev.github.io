export type WorkLogEntry = {
  date: string;
  title: string;
  tags: string[];
  public: boolean;
  content: string;
};

const RAW_BASE =
  "https://raw.githubusercontent.com/raphael-x-ev/work-log/main";
const INDEX_URL = `${RAW_BASE}/index.md`;

export async function fetchWorkLogs(): Promise<WorkLogEntry[]> {
  const res = await fetch(INDEX_URL, { cache: "no-store" });
  if (!res.ok) {
    throw new Error(`GitHub content responded with ${res.status}`);
  }

  const index = await res.text();
  const dates = Array.from(
    new Set(
      Array.from(index.matchAll(/^- (\d{4}-\d{2}-\d{2})\b/gm), (m) => m[1])
    )
  ).sort((a, b) => b.localeCompare(a));

  const logs = await Promise.all(
    dates.map(async (date) => {
      const fileRes = await fetch(`${RAW_BASE}/${date}.md`, {
        cache: "no-store",
      });
      if (!fileRes.ok) return null;
      const text = await fileRes.text();
      return parseMarkdownLog(text, date);
    })
  );

  return logs.filter((log): log is WorkLogEntry => log !== null);
}

/** Keep in sync with splitFrontmatter in scripts/build-work-logs-db.mjs. */
function splitFrontmatter(markdown: string) {
  const lines = markdown.split(/\r?\n/);
  if (lines[0]?.trim() !== "---") {
    return { frontmatter: "", hasFrontmatter: false, content: markdown.trim() };
  }

  const closingIndex = lines.findIndex(
    (line, index) => index > 0 && line.trim() === "---"
  );
  if (closingIndex === -1) {
    return { frontmatter: "", hasFrontmatter: false, content: markdown.trim() };
  }

  return {
    frontmatter: lines.slice(1, closingIndex).join("\n"),
    hasFrontmatter: true,
    content: lines.slice(closingIndex + 1).join("\n").trim(),
  };
}

export function parseMarkdownLog(
  markdown: string,
  fallbackDate: string
): WorkLogEntry | null {
  const { frontmatter, hasFrontmatter, content } =
    splitFrontmatter(markdown);

  let date = fallbackDate;
  let title = "Work Log";
  let tags: string[] = [];
  let isPublic = false;

  if (hasFrontmatter) {
    const fm = frontmatter;
    const dateMatch = fm.match(/date:\s*(.+)/);
    if (dateMatch) date = dateMatch[1].trim();

    const titleMatch = fm.match(/title:\s*(.+)/);
    if (titleMatch) title = titleMatch[1].trim().replace(/^["']|["']$/g, "");

    const tagsMatch = fm.match(/tags:\s*\[(.*?)\]/);
    if (tagsMatch) {
      tags = tagsMatch[1]
        .split(",")
        .map((t) => t.trim().replace(/^["']|["']$/g, ""))
        .filter(Boolean);
    }

    const publicMatch = fm.match(/public:\s*(true|false)/i);
    if (publicMatch) isPublic = publicMatch[1].toLowerCase() === "true";
  }

  return {
    date,
    title,
    tags,
    public: isPublic,
    content,
  };
}
