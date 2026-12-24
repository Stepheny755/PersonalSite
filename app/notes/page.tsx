import type { Metadata } from "next";
import { promises as fs } from "fs";
import path from "path";
import { Table } from "./table";

export const metadata: Metadata = { title: "Course notes · Stephen Yang" };

export default async function Notes() {
  const notesDirectory = path.join(process.cwd(), "public/docs/notes");
  const filenames = await fs.readdir(notesDirectory);
  const groups: Record<string, string[]> = {};

  for (const filename of filenames.sort()) {
    const match = filename.match(/^[A-Z]+(\d{3,4})_.*\.pdf$/i);
    if (!match) continue;

    const level = String(Math.floor(Number(match[1]) / 100));
    (groups[level] ??= []).push(filename);
  }

  return (
    <main id="main-content" className="site-main">
      <h1>Course notes</h1>
      <p className="page-intro">
        Notes and cheatsheets from my time studying computer engineering at the
        University of Toronto.
      </p>
      <Table fns={groups} />
    </main>
  );
}
