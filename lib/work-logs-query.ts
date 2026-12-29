import type { Database, SqlJsStatic } from "sql.js";
import { fetchWorkLogs, type WorkLogEntry } from "@/lib/github-logs";

export const WORK_LOGS_DB_URL = "/data/work-logs.sqlite";
const SQL_WASM_URL = "/sql-wasm.wasm";

export type WorkLogQuery = {
  search: string;
  tag: string;
  page: number;
  pageSize: number;
};

export type WorkLogQueryResult = {
  logs: WorkLogEntry[];
  total: number;
  totalPages: number;
  page: number;
  tags: string[];
  source: "sqlite" | "github";
};

let sqlPromise: Promise<SqlJsStatic> | null = null;
let dbPromise: Promise<Database> | null = null;
let liveLogsPromise: Promise<WorkLogEntry[]> | null = null;
let sqliteUnavailable = false;

function loadSql() {
  if (!sqlPromise) {
    sqlPromise = import("sql.js")
      .then(({ default: initSqlJs }) =>
        initSqlJs({
          locateFile: (file) =>
            file.endsWith(".wasm") ? SQL_WASM_URL : `/${file}`,
        })
      )
      .catch((error) => {
        sqlPromise = null;
        throw error;
      });
  }
  return sqlPromise;
}

function loadDatabase() {
  if (!dbPromise) {
    dbPromise = Promise.all([
      loadSql(),
      fetch(WORK_LOGS_DB_URL).then(async (res) => {
        if (!res.ok) {
          throw new Error(`SQLite index responded with ${res.status}`);
        }
        return new Uint8Array(await res.arrayBuffer());
      }),
    ])
      .then(([SQL, data]) => new SQL.Database(data))
      .catch((error) => {
        dbPromise = null;
        throw error;
      });
  }
  return dbPromise;
}

function escapeLike(value: string) {
  return value.replace(/[!%_]/g, (char) => `!${char}`);
}

function buildWhere(search: string, tag: string) {
  const conditions: string[] = [];
  const params: (string | number)[] = [];
  const tokens = search.trim().split(/\s+/).filter(Boolean);

  for (const token of tokens) {
    const pattern = `%${escapeLike(token)}%`;
    conditions.push(`(
      l.title LIKE ? ESCAPE '!'
      OR l.content LIKE ? ESCAPE '!'
      OR EXISTS (
        SELECT 1 FROM work_log_tags st
        WHERE st.log_date = l.date AND st.tag LIKE ? ESCAPE '!'
      )
    )`);
    params.push(pattern, pattern, pattern);
  }

  if (tag) {
    conditions.push(`EXISTS (
      SELECT 1 FROM work_log_tags t
      WHERE t.log_date = l.date AND t.tag = ?
    )`);
    params.push(tag);
  }

  return {
    clause: conditions.length ? `WHERE ${conditions.join(" AND ")}` : "",
    params,
  };
}

function readTags(db: Database) {
  const stmt = db.prepare(
    "SELECT DISTINCT tag FROM work_log_tags ORDER BY tag COLLATE NOCASE"
  );
  const tags: string[] = [];
  while (stmt.step()) {
    const row = stmt.getAsObject();
    if (typeof row.tag === "string") tags.push(row.tag);
  }
  stmt.free();
  return tags;
}

async function querySqlite(params: WorkLogQuery): Promise<WorkLogQueryResult> {
  const db = await loadDatabase();
  const { clause, params: whereParams } = buildWhere(
    params.search,
    params.tag
  );

  const countStmt = db.prepare(
    `SELECT COUNT(*) AS total FROM work_logs l ${clause}`
  );
  countStmt.bind(whereParams);
  countStmt.step();
  const total = Number(countStmt.getAsObject().total ?? 0);
  countStmt.free();

  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const safePage = Math.min(Math.max(1, params.page), totalPages);
  const offset = (safePage - 1) * params.pageSize;

  const listStmt = db.prepare(`
    SELECT l.date, l.title, l.content, l.is_public
    FROM work_logs l
    ${clause}
    ORDER BY l.date DESC
    LIMIT ? OFFSET ?
  `);
  listStmt.bind([...whereParams, params.pageSize, offset]);

  const logs: WorkLogEntry[] = [];
  while (listStmt.step()) {
    const row = listStmt.getAsObject();
    const date = String(row.date);
    const tagStmt = db.prepare(
      "SELECT tag FROM work_log_tags WHERE log_date = ? ORDER BY tag COLLATE NOCASE"
    );
    tagStmt.bind([date]);
    const tags: string[] = [];
    while (tagStmt.step()) {
      const tagRow = tagStmt.getAsObject();
      if (typeof tagRow.tag === "string") tags.push(tagRow.tag);
    }
    tagStmt.free();

    logs.push({
      date,
      title: String(row.title),
      content: String(row.content),
      tags,
      public: Number(row.is_public) === 1,
    });
  }
  listStmt.free();

  return {
    logs,
    total,
    totalPages,
    page: safePage,
    tags: readTags(db),
    source: "sqlite",
  };
}

async function getLiveLogs() {
  if (!liveLogsPromise) {
    liveLogsPromise = fetchWorkLogs().catch((error) => {
      liveLogsPromise = null;
      throw error;
    });
  }
  return liveLogsPromise;
}

function queryInMemory(
  logs: WorkLogEntry[],
  params: WorkLogQuery
): WorkLogQueryResult {
  const tokens = params.search
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  const filtered = logs
    .filter((log) => {
      if (params.tag && !log.tags.includes(params.tag)) return false;
      if (tokens.length === 0) return true;
      const haystack = `${log.title}\n${log.content}\n${log.tags.join(
        " "
      )}`.toLowerCase();
      return tokens.every((token) => haystack.includes(token));
    })
    .sort((a, b) => b.date.localeCompare(a.date));

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / params.pageSize));
  const safePage = Math.min(Math.max(1, params.page), totalPages);
  const start = (safePage - 1) * params.pageSize;
  const tags = Array.from(new Set(logs.flatMap((log) => log.tags))).sort(
    (a, b) => a.localeCompare(b, undefined, { sensitivity: "base" })
  );

  return {
    logs: filtered.slice(start, start + params.pageSize),
    total,
    totalPages,
    page: safePage,
    tags,
    source: "github",
  };
}

export async function queryWorkLogs(
  params: WorkLogQuery
): Promise<WorkLogQueryResult> {
  if (!sqliteUnavailable) {
    try {
      return await querySqlite(params);
    } catch (error) {
      sqliteUnavailable = true;
      console.warn(
        "SQLite work log index unavailable; falling back to live GitHub fetch.",
        error
      );
    }
  }

  const logs = await getLiveLogs();
  return queryInMemory(logs, params);
}
