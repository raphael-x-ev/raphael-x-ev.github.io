/**
 * @jest-environment node
 */
import { fetchWorkLogs, parseMarkdownLog } from "./github-logs";

function mockResponse(body: string, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    text: async () => body,
  } as Response;
}

describe("parseMarkdownLog", () => {
  it("parses frontmatter and removes it from the content", () => {
    const markdown = `---
date: 2026-12-30
title: "Resume update"
tags: [resume, cleanup]
public: true
---

# Work log

Did the work.`;

    expect(parseMarkdownLog(markdown, "2026-01-01")).toEqual({
      date: "2026-12-30",
      title: "Resume update",
      tags: ["resume", "cleanup"],
      public: true,
      content: "# Work log\n\nDid the work.",
    });
  });

  it("uses defaults when frontmatter is missing", () => {
    expect(parseMarkdownLog("Plain content", "2026-12-30")).toEqual({
      date: "2026-12-30",
      title: "Work Log",
      tags: [],
      public: false,
      content: "Plain content",
    });
  });

  it("falls back to the fallback date when date is missing", () => {
    const markdown = `---
title: 'No date'
tags: []
public: false
---

Body`;

    expect(parseMarkdownLog(markdown, "2026-12-29")).toMatchObject({
      date: "2026-12-29",
      title: "No date",
      tags: [],
      public: false,
      content: "Body",
    });
  });

  it("only marks a log public when public is true", () => {
    const markdown = `---
title: Private log
public: false
---

Body`;

    expect(parseMarkdownLog(markdown, "2026-12-29")?.public).toBe(false);
  });
});

describe("fetchWorkLogs", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("fetches logs newest first, deduplicates dates, and skips missing files", async () => {
    const fetchSpy = jest
      .spyOn(globalThis, "fetch")
      .mockImplementation(async (input) => {
        const url = String(input);

        if (url.endsWith("index.md")) {
          return mockResponse(
            [
              "- 2026-12-29 — Old `private`",
              "- 2026-12-30 — New `private`",
              "- 2026-12-29 — Duplicate `private`",
              "- not-a-date — Ignored",
            ].join("\n")
          );
        }

        if (url.endsWith("2026-12-30.md")) {
          return mockResponse("---\ntitle: New\n---\nNew content");
        }

        if (url.endsWith("2026-12-29.md")) {
          return mockResponse("Not found", 404);
        }

        return mockResponse("Not found", 404);
      });

    const logs = await fetchWorkLogs();

    expect(logs).toEqual([
      {
        date: "2026-12-30",
        title: "New",
        tags: [],
        public: false,
        content: "New content",
      },
    ]);
    expect(fetchSpy).toHaveBeenCalledWith(
      "https://raw.githubusercontent.com/raphael-x-ev/work-log/main/index.md",
      { cache: "no-store" }
    );
    expect(fetchSpy).toHaveBeenCalledTimes(3);
  });

  it("throws when the index request fails", async () => {
    jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(mockResponse("Error", 500));

    await expect(fetchWorkLogs()).rejects.toThrow(
      "GitHub content responded with 500"
    );
  });

  it("returns an empty list when the index has no log entries", async () => {
    jest
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(mockResponse("# Work Log Index\n"));

    await expect(fetchWorkLogs()).resolves.toEqual([]);
  });
});
