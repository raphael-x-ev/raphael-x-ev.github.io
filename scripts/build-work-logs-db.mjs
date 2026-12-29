import { copyFile, mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import initSqlJs from "sql.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PUBLIC_DIR = path.join(ROOT, "public");
const DATA_DIR = path.join(PUBLIC_DIR, "data");
const DB_PATH = path.join(DATA_DIR, "work-logs.sqlite");
const WASM_SOURCE = path.join(ROOT, "node_modules/sql.js/dist/sql-wasm.wasm");
const WASM_DEST = path.join(PUBLIC_DIR, "sql-wasm.wasm");

const RAW_BASE =
  "https://raw.githubusercontent.com/raphael-x-ev/work-log/main";
const INDEX_URL = `${RAW_BASE}/index.md`;

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`${url} responded with ${res.status}`);
  }
  return res.text();
}

/** Keep in sync with splitFrontmatter in lib/github-logs.ts. */
function splitFrontmatter(markdown) {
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

/** Keep in sync with parseMarkdownLog in lib/github-logs.ts. */
function parseMarkdownLog(markdown, fallbackDate) {
  const { frontmatter, hasFrontmatter, content } =
    splitFrontmatter(markdown);

  let date = fallbackDate;
  let title = "Work Log";
  let tags = [];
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

async function fetchWorkLogs() {
  const index = await fetchText(INDEX_URL);
  const dates = Array.from(
    new Set(
      Array.from(index.matchAll(/^- (\d{4}-\d{2}-\d{2})\b/gm), (m) => m[1])
    )
  ).sort((a, b) => b.localeCompare(a));

  if (dates.length === 0) {
    throw new Error("No work log dates found in index.md");
  }

  const logs = await Promise.all(
    dates.map(async (date) => {
      try {
        const text = await fetchText(`${RAW_BASE}/${date}.md`);
        return parseMarkdownLog(text, date);
      } catch (error) {
        console.warn(
          `[work-logs-db] Skipping ${date}.md:`,
          error instanceof Error ? error.message : error
        );
        return null;
      }
    })
  );

  const validLogs = logs.filter((log) => log !== null);
  if (validLogs.length === 0) {
    throw new Error("All work log fetches failed");
  }

  return validLogs;
}

async function buildDatabase(logs) {
  const SQL = await initSqlJs();
  const db = new SQL.Database();

  db.run(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE meta (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL
    );

    CREATE TABLE work_logs (
      date TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      is_public INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE work_log_tags (
      log_date TEXT NOT NULL REFERENCES work_logs(date) ON DELETE CASCADE,
      tag TEXT NOT NULL,
      PRIMARY KEY (log_date, tag)
    );

    CREATE INDEX idx_work_logs_date ON work_logs(date DESC);
    CREATE INDEX idx_work_log_tags_tag ON work_log_tags(tag);
    CREATE INDEX idx_work_log_tags_log_date ON work_log_tags(log_date);
  `);

  const insertLog = db.prepare(`
    INSERT INTO work_logs (date, title, content, is_public)
    VALUES (?, ?, ?, ?)
  `);
  const insertTag = db.prepare(`
    INSERT OR IGNORE INTO work_log_tags (log_date, tag)
    VALUES (?, ?)
  `);
  const insertMeta = db.prepare(`
    INSERT INTO meta (key, value) VALUES (?, ?)
  `);

  db.run("BEGIN");
  try {
    for (const log of logs) {
      insertLog.run([
        log.date,
        log.title,
        log.content,
        log.public ? 1 : 0,
      ]);
      for (const tag of log.tags) {
        insertTag.run([log.date, tag]);
      }
    }

    insertMeta.run(["schema_version", "1"]);
    insertMeta.run(["generated_at", new Date().toISOString()]);
    insertMeta.run(["source", INDEX_URL]);

    db.run("COMMIT");
  } catch (error) {
    db.run("ROLLBACK");
    throw error;
  } finally {
    insertLog.free();
    insertTag.free();
    insertMeta.free();
  }

  const bytes = db.export();
  db.close();
  return bytes;
}

async function main() {
  await mkdir(DATA_DIR, { recursive: true });
  await copyFile(WASM_SOURCE, WASM_DEST);

  try {
    const logs = await fetchWorkLogs();
    const bytes = await buildDatabase(logs);
    const tempPath = `${DB_PATH}.tmp`;
    await writeFile(tempPath, Buffer.from(bytes));
    await rename(tempPath, DB_PATH);
    console.log(
      `[work-logs-db] Wrote ${logs.length} work logs to public/data/work-logs.sqlite`
    );
  } catch (error) {
    try {
      await readFile(DB_PATH);
      console.warn(
        `[work-logs-db] Failed to refresh database (${error instanceof Error ? error.message : error}). Keeping existing public/data/work-logs.sqlite.`
      );
    } catch {
      throw error;
    }
  }
}

await main();
