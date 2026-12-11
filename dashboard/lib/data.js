import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// The dashboard lives in dashboard/, the journal content one level up.
const ROOT = path.join(process.cwd(), "..");

export function getCurriculum() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "curriculum.json"), "utf8"));
}

export function getModule(id) {
  return getCurriculum().modules.find((m) => m.id === id) ?? null;
}

export function getResults(id) {
  const file = path.join(ROOT, "modules", id, "results.json");
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}

export function getNotesHtml(id) {
  const file = path.join(ROOT, "modules", id, "notes.md");
  return fs.existsSync(file) ? marked.parse(fs.readFileSync(file, "utf8")) : null;
}

export const REPO_URL = "https://github.com/surprised-potato/ml-practice-journal";

export const STATUS_LABEL = { planned: "Planned", "in-progress": "In progress", done: "Done" };
