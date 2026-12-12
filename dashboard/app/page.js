import Link from "next/link";
import { getCurriculum, getNotebookPath, colabUrl, STATUS_LABEL } from "@/lib/data";

export default function Home() {
  const { title, subtitle, modules } = getCurriculum();
  const done = modules.filter((m) => m.status === "done").length;
  const active = modules.find((m) => m.status === "in-progress");

  return (
    <>
      <section className="hero">
        <h1>{title}</h1>
        <p className="muted">{subtitle}</p>
      </section>

      <section className="tiles">
        <div className="tile">
          <div className="tile-label">Modules done</div>
          <div className="tile-value">{done}<span className="muted"> / {modules.length}</span></div>
          <div className="progress" role="progressbar" aria-valuenow={done} aria-valuemin={0} aria-valuemax={modules.length}>
            <div style={{ width: `${(done / modules.length) * 100}%` }} />
          </div>
        </div>
        <div className="tile">
          <div className="tile-label">Working on now</div>
          <div className="tile-value small">
            {active ? <Link href={`/modules/${active.id}/`}>{active.number}. {active.title}</Link> : "Nothing yet"}
          </div>
        </div>
      </section>

      <h2>Curriculum</h2>
      <ol className="grid">
        {modules.map((m) => {
          const body = (
            <>
              <div className="card-head">
                <span className="num">{String(m.number).padStart(2, "0")}</span>
                <span className={`badge ${m.status}`}>{STATUS_LABEL[m.status]}</span>
              </div>
              <h3>{m.title}</h3>
              <p className="muted small">{m.family}</p>
              <p className="small">Dataset: {m.dataset.name}</p>
            </>
          );
          const nb = getNotebookPath(m.id);
          return (
            <li key={m.id} className={`card ${m.status}`}>
              <Link href={`/modules/${m.id}/`}>{body}</Link>
              {nb && <a className="card-colab" href={colabUrl(nb)}>Open in Colab ↗</a>}
            </li>
          );
        })}
      </ol>
    </>
  );
}
