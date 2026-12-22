export type WorkLogEntry = {
  date: string;
  title: string;
  tags: string[];
  public: boolean;
  content: string;
};

const CONTENTS_URL =
  "https://api.github.com/repos/raphael-x-ev/work-log/contents";

type GitHubContentItem = {
  name: string;
  type: string;
  download_url: string | null;
};

export async function fetchWorkLogs(): Promise<WorkLogEntry[]> {
  const res = await fetch(CONTENTS_URL);
  if (!res.ok) {
    throw new Error(`GitHub API responded with ${res.status}`);
  }

  const items: GitHubContentItem[] = await res.json();
  if (!Array.isArray(items)) {
    throw new Error("Unexpected response from GitHub API");
  }

  const files = items
    .filter(
      (item) =>
        item.type === "file" &&
        item.download_url &&
        /^\d{4}-\d{2}-\d{2}\.md$/.test(item.name)
    )
    .sort((a, b) => b.name.localeCompare(a.name));

  const logs = await Promise.all(
    files.map(async (file) => {
      const fileRes = await fetch(file.download_url!);
      if (!fileRes.ok) return null;
      const text = await fileRes.text();
      return parseMarkdownLog(text, file.name.replace(".md", ""));
    })
  );

  return logs.filter((log): log is WorkLogEntry => log !== null);
}

export function parseMarkdownLog(
  markdown: string,
  fallbackDate: string
): WorkLogEntry | null {
  const frontmatterRegex = /^---\s*([\s\S]*?)\s*---/;
  const match = markdown.match(frontmatterRegex);

  let date = fallbackDate;
  let title = "Work Log";
  let tags: string[] = [];
  let isPublic = false;

  if (match) {
    const fm = match[1];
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
    content: markdown.replace(frontmatterRegex, "").trim(),
  };
}
