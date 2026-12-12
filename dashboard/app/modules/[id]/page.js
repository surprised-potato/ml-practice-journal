import Link from "next/link";
import { notFound } from "next/navigation";
import { getCurriculum, getModule, getResults, getNotesHtml, getNotebookPath, colabUrl, REPO_URL, STATUS_LABEL } from "@/lib/data";
import KnnResults from "@/components/KnnResults";
import MetricsResults from "@/components/MetricsResults";

// Each algorithm gets its own results view. Add new ones here as modules are built.
const RESULT_VIEWS = { "01-knn": KnnResults };

export function generateStaticParams() {
  return getCurriculum().modules.map((m) => ({ id: m.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const m = getModule(id);
  return { title: m ? `${m.number}. ${m.title} · ML Practice Journal` : "Not found" };
}

export default async function ModulePage({ params }) {
  const { id } = await params;
  const m = getModule(id);
  if (!m) notFound();
  const results = getResults(id);
  const notes = getNotesHtml(id);
  const View = RESULT_VIEWS[id] ?? (results?.metrics ? MetricsResults : null);
  const nbPath = getNotebookPath(id);

  return (
    <>
      <p className="small"><Link href="/">← All modules</Link></p>
      <section className="hero">
        <div className="card-head">
          <span className="num">Module {m.number}</span>
          <span className={`badge ${m.status}`}>{STATUS_LABEL[m.status]}</span>
        </div>
        <h1>{m.title}</h1>
        <p className="muted">
          {m.family} · Dataset: {m.dataset.name} (
          <a href={`https://www.kaggle.com/${m.dataset.kaggle.startsWith("competitions/") ? m.dataset.kaggle : "datasets/" + m.dataset.kaggle}`}>Kaggle</a>)
        </p>
        {nbPath && (
          <p className="actions">
            <a className="button" href={colabUrl(nbPath)}>Open in Colab</a>
            <a className="small" href={`${REPO_URL}/blob/main/${nbPath}`}>View notebook on GitHub</a>
          </p>
        )}
      </section>

      <section>
        <h2>Concepts</h2>
        <ul className="chips">{m.concepts.map((c) => <li key={c}>{c}</li>)}</ul>
      </section>

      {results && View ? (
        <View results={results} />
      ) : nbPath ? (
        <section className="panel">
          <h2>Results</h2>
          <p className="muted">
            Nothing yet. Work through the notebook in Colab, run the last cell, then use
            File → Save a copy in GitHub to save it to <code>{nbPath}</code> on <code>main</code>.
            Your results and notes will show up here after the next deploy.
          </p>
        </section>
      ) : (
        <section className="panel">
          <h2>Coming up</h2>
          <p className="muted">This module doesn't have a notebook yet.</p>
        </section>
      )}

      {notes && (
        <section className="panel">
          <h2>Notes</h2>
          <div className="prose" dangerouslySetInnerHTML={{ __html: notes }} />
        </section>
      )}

    </>
  );
}
