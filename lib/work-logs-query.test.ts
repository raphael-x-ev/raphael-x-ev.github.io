/**
 * @jest-environment node
 */
import type { WorkLogEntry } from "./github-logs";

const sampleLogs: WorkLogEntry[] = [
  {
    date: "2026-12-29",
    title: "SQLite search filters",
    tags: ["sqlite", "build-log"],
    public: false,
    content: "Added tag filtering and pagination to the Build Log.",
  },
  {
    date: "2026-12-30",
    title: "Resume experience cleanup",
    tags: ["resume", "cleanup"],
    public: false,
    content: "Combined GreyTech and iAccess Vision on the resume.",
  },
  {
    date: "2026-12-27",
    title: "Project poster",
    tags: ["design", "build-log"],
    public: true,
    content: "Created a promo poster and project previews.",
  },
];

type QueryModule = typeof import("./work-logs-query");

async function loadQueryModule(fetchWorkLogs: jest.Mock): Promise<QueryModule> {
  jest.resetModules();
  jest.doMock("sql.js", () => ({
    __esModule: true,
    default: jest.fn(() => Promise.reject(new Error("sqlite unavailable"))),
  }));
  jest.doMock("@/lib/github-logs", () => ({
    __esModule: true,
    fetchWorkLogs,
  }));
  globalThis.fetch = jest
    .fn()
    .mockRejectedValue(new Error("sqlite fetch unavailable")) as typeof fetch;

  return import("./work-logs-query");
}

describe("queryWorkLogs fallback", () => {
  const warnSpy = jest.spyOn(console, "warn").mockImplementation(() => {});

  afterEach(() => {
    jest.restoreAllMocks();
    warnSpy.mockImplementation(() => {});
  });

  it("falls back to GitHub logs and returns filtered, sorted results", async () => {
    const fetchWorkLogs = jest.fn().mockResolvedValue(sampleLogs);
    const { queryWorkLogs } = await loadQueryModule(fetchWorkLogs);

    const result = await queryWorkLogs({
      search: "BUILD log",
      tag: "",
      page: 1,
      pageSize: 10,
    });

    expect(fetchWorkLogs).toHaveBeenCalledTimes(1);
    expect(result.source).toBe("github");
    expect(result.total).toBe(2);
    expect(result.logs.map((log) => log.date)).toEqual([
      "2026-12-29",
      "2026-12-27",
    ]);
    expect(warnSpy).toHaveBeenCalledWith(
      "SQLite work log index unavailable; falling back to live GitHub fetch.",
      expect.any(Error)
    );
  });

  it("filters by tag and keeps tags sorted case-insensitively", async () => {
    const fetchWorkLogs = jest.fn().mockResolvedValue(sampleLogs);
    const { queryWorkLogs } = await loadQueryModule(fetchWorkLogs);

    const result = await queryWorkLogs({
      search: "",
      tag: "build-log",
      page: 1,
      pageSize: 10,
    });

    expect(result.total).toBe(2);
    expect(result.logs.map((log) => log.date)).toEqual([
      "2026-12-29",
      "2026-12-27",
    ]);
    expect(result.tags).toEqual([
      "build-log",
      "cleanup",
      "design",
      "resume",
      "sqlite",
    ]);
  });

  it("paginates results and clamps out-of-range page numbers", async () => {
    const fetchWorkLogs = jest.fn().mockResolvedValue(sampleLogs);
    const { queryWorkLogs } = await loadQueryModule(fetchWorkLogs);

    const firstPage = await queryWorkLogs({
      search: "",
      tag: "",
      page: 1,
      pageSize: 2,
    });
    expect(firstPage.logs.map((log) => log.date)).toEqual([
      "2026-12-30",
      "2026-12-29",
    ]);
    expect(firstPage.totalPages).toBe(2);

    const clampedPage = await queryWorkLogs({
      search: "",
      tag: "",
      page: 99,
      pageSize: 2,
    });
    expect(clampedPage.page).toBe(2);
    expect(clampedPage.logs.map((log) => log.date)).toEqual(["2026-12-27"]);
  });

  it("returns an empty page when nothing matches", async () => {
    const fetchWorkLogs = jest.fn().mockResolvedValue(sampleLogs);
    const { queryWorkLogs } = await loadQueryModule(fetchWorkLogs);

    const result = await queryWorkLogs({
      search: "does-not-exist",
      tag: "",
      page: 1,
      pageSize: 10,
    });

    expect(result.logs).toEqual([]);
    expect(result.total).toBe(0);
    expect(result.totalPages).toBe(1);
    expect(result.page).toBe(1);
  });
});
