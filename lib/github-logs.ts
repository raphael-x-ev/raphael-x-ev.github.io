import { parseMarkdownLog } from "@/lib/work-logs-parser.mjs";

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


