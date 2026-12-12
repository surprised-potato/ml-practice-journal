// Generic results view: one tile per metric the notebook exported.
const FORMAT = {
  pct: (v) => `${(v * 100).toFixed(1)}%`,
  num: (v) => (Math.abs(v) >= 100 ? v.toLocaleString("en-US", { maximumFractionDigits: 1 }) : v.toFixed(3)),
  int: (v) => Math.round(v).toLocaleString("en-US"),
  money: (v) => `$${Math.round(v).toLocaleString("en-US")}`,
  text: (v) => String(v),
};

export default function MetricsResults({ results }) {
  return (
    <section>
      <h2>My results</h2>
      <div className="tiles four">
        {results.metrics.map((m) => (
          <div className="tile" key={m.label}>
            <div className="tile-label">{m.label}</div>
            <div className="tile-value">{(FORMAT[m.format] ?? FORMAT.text)(m.value)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
