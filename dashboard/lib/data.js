import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

// The dashboard lives in dashboard/, the journal content one level up.
const ROOT = path.join(process.cwd(), "..");
export const REPO = "surprised-potato/ml-practice-journal";
export const REPO_URL = `https://github.com/${REPO}`;
export const STATUS_LABEL = { planned: "Not started", "in-progress": "In progress", done: "Done" };

// Printed by the notebook's last cell; the dashboard reads it from the saved outputs.
const RESULTS_MARKER = "DASHBOARD_RESULTS:";
const NOTES_HEADING = /^##\s+My notes\s*\n?/i;
const NOTES_PLACEHOLDER = "_Replace this with your own write-up";

export function getCurriculum() {
  return JSON.parse(fs.readFileSync(path.join(ROOT, "curriculum.json"), "utf8"));
}

export function getModule(id) {
  return getCurriculum().modules.find((m) => m.id === id) ?? null;
}

/** Path of the module's notebook relative to the repo root, or null. */
export function getNotebookPath(id) {
  const dir = path.join(ROOT, "modules", id);
  if (!fs.existsSync(dir)) return null;
  const nb = fs.readdirSync(dir).find((f) => f.endsWith(".ipynb"));
  return nb ? `modules/${id}/${nb}` : null;
}

export function colabUrl(nbPath) {
  return `https://colab.research.google.com/github/${REPO}/blob/main/${nbPath}`;
}

function readNotebook(id) {
  const p = getNotebookPath(id);
  if (!p) return null;
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, p), "utf8"));
  } catch {
    return null;
  }
}

const text = (src) => (Array.isArray(src) ? src.join("") : src ?? "");

/** Results the notebook printed with RESULTS_MARKER in its saved outputs (last one wins). */
export function getResults(id) {
  const nb = readNotebook(id);
  if (!nb) return null;
  let found = null;
  for (const cell of nb.cells ?? []) {
    for (const out of cell.outputs ?? []) {
      const body = out.output_type === "stream" ? text(out.text) : text(out.data?.["text/plain"]);
      for (const line of body.split("\n")) {
        if (line.startsWith(RESULTS_MARKER)) {
          try {
            found = JSON.parse(line.slice(RESULTS_MARKER.length));
          } catch {}
        }
      }
    }
  }
  return found;
}

/** The "## My notes" markdown cell, rendered, unless it's still the placeholder. */
export function getNotesHtml(id) {
  const nb = readNotebook(id);
  const cell = nb?.cells?.find((c) => c.cell_type === "markdown" && NOTES_HEADING.test(text(c.source)));
  if (!cell) return null;
  const body = text(cell.source).replace(NOTES_HEADING, "").trim();
  if (!body || body.includes(NOTES_PLACEHOLDER)) return null;
  return marked.parse(body);
}
