import KSweepChart from "./KSweepChart";

const pct = (x) => `${(x * 100).toFixed(1)}%`;

export default function KnnResults({ results: r }) {
  const { tn, fp, fn, tp } = r.test.confusion;
  const scaleGain = r.scaling.scaled_cv_acc - r.scaling.unscaled_cv_acc;
  const best = r.k_sweep.find((p) => p.k === r.best_k);

  return (
    <>
      <section>
        <h2>Test-set results (k = {r.best_k})</h2>
        <p className="muted small">
          {r.split.train} training rows, {r.split.test} held-out test rows, {r.dataset.features} features.
          Positive class: {r.dataset.positive_class} ({pct(r.dataset.positive_rate)} of rows).
        </p>
        <div className="tiles four">
          <Stat label="Accuracy" value={pct(r.test.accuracy)} />
          <Stat label="Recall (malignant)" value={pct(r.test.recall)} note={`${fn} of ${fn + tp} malignant missed`} />
          <Stat label="Precision (malignant)" value={pct(r.test.precision)} note={`${fp} false alarm${fp === 1 ? "" : "s"}`} />
          <Stat label="F1" value={r.test.f1.toFixed(3)} />
        </div>
      </section>

      <section className="panel">
        <h2>Choosing k</h2>
        <p className="muted small">
          Training accuracy against 5-fold cross-validated accuracy for odd k from 1 to {r.k_sweep.at(-1).k}.
          Best CV accuracy is {pct(best.cv_acc)} at k = {r.best_k}. At k = 1 the model scores 100% on data it has memorised.
        </p>
        <KSweepChart data={r.k_sweep} bestK={r.best_k} />
      </section>

      <div className="two-col">
        <section className="panel">
          <h2>Does scaling matter?</h2>
          <p className="muted small">5-fold CV accuracy at k = 5, same model, with and without StandardScaler.</p>
          <div className="tiles">
            <Stat label="Without scaling" value={pct(r.scaling.unscaled_cv_acc)} />
            <Stat label="With scaling" value={pct(r.scaling.scaled_cv_acc)} note={`+${(scaleGain * 100).toFixed(1)} points`} />
          </div>
        </section>

        <section className="panel">
          <h2>Confusion matrix</h2>
          <p className="muted small">Rows are the true diagnosis, columns the prediction. Darker means more tumours.</p>
          <ConfusionMatrix tn={tn} fp={fp} fn={fn} tp={tp} />
        </section>
      </div>
    </>
  );
}

function Stat({ label, value, note }) {
  return (
    <div className="tile">
      <div className="tile-label">{label}</div>
      <div className="tile-value">{value}</div>
      {note && <div className="muted small">{note}</div>}
    </div>
  );
}

// Sequential blue ramp (light -> dark), from the dataviz reference palette.
const RAMP = ["#cce3fd", "#9dc8f7", "#6aabf1", "#338ced", "#2370cd", "#1757ac", "#0e3d7e"];

function ConfusionMatrix({ tn, fp, fn, tp }) {
  const max = Math.max(tn, fp, fn, tp);
  const cell = (n, label) => {
    const step = Math.round((n / max) * (RAMP.length - 1));
    return (
      <td style={{ background: RAMP[step], color: step >= 3 ? "#fff" : "#191919" }} title={`${label}: ${n}`}>
        <strong>{n}</strong>
        <span>{label}</span>
      </td>
    );
  };
  return (
    <table className="cm">
      <thead>
        <tr><th /><th>Predicted benign</th><th>Predicted malignant</th></tr>
      </thead>
      <tbody>
        <tr><th>Actually benign</th>{cell(tn, "true negative")}{cell(fp, "false alarm")}</tr>
        <tr><th>Actually malignant</th>{cell(fn, "missed cancer")}{cell(tp, "caught")}</tr>
      </tbody>
    </table>
  );
}
