/**
 * @typedef {Object} ParsedWorkLog
 * @property {string} date
 * @property {string} title
 * @property {string[]} tags
 * @property {boolean} public
 * @property {string} content
 */

/**
 * @param {string} markdown
 */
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

/**
 * @param {string} markdown
 * @param {string} fallbackDate
 * @returns {ParsedWorkLog}
 */
export function parseMarkdownLog(markdown, fallbackDate) {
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
