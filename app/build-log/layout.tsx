import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Build Log",
  description:
    "Recent AI Driven Development work logs by Raphael E. Valdez, indexed in SQLite and searchable in the browser with pagination, loading states, and error recovery.",
};

export default function BuildLogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
