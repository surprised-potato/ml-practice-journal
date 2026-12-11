"use client";
import { useState } from "react";

const W = 640, H = 300;
const M = { top: 16, right: 16, bottom: 40, left: 48 };
const SERIES = [
  { key: "cv_acc", name: "5-fold CV", cls: "s1" },
  { key: "train_acc", name: "Training", cls: "s2" },
];

export default function KSweepChart({ data, bestK }) {
  const [hover, setHover] = useState(null);
  const [showTable, setShowTable] = useState(false);

  const ks = data.map((d) => d.k);
  const vals = data.flatMap((d) => [d.cv_acc, d.train_acc]);
  const yMin = Math.floor(Math.min(...vals) * 50) / 50; // round down to 0.02
  const yMax = 1;
  const x = (k) => M.left + ((k - ks[0]) / (ks.at(-1) - ks[0])) * (W - M.left - M.right);
  const y = (v) => M.top + (1 - (v - yMin) / (yMax - yMin)) * (H - M.top - M.bottom);
  const yTicks = [];
  for (let t = yMin; t <= yMax + 1e-9; t += 0.02) yTicks.push(+t.toFixed(2));
  const step = Math.max(1, Math.ceil(ks.length / 6));
  const xTicks = ks.filter((_, i) => i % step === 0);
  const path = (key) => data.map((d, i) => `${i ? "L" : "M"}${x(d.k)},${y(d[key])}`).join("");

  const onMove = (e) => {
    const svg = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - svg.left) / svg.width) * W;
    let nearest = data[0];
    for (const d of data) if (Math.abs(x(d.k) - px) < Math.abs(x(nearest.k) - px)) nearest = d;
    setHover(nearest);
  };

  return (
    <div className="chart">
      <div className="legend">
        {SERIES.map((s) => (
          <span key={s.key}><i className={`swatch ${s.cls}`} />{s.name}</span>
        ))}
        <button className="link-btn" onClick={() => setShowTable((v) => !v)}>
          {showTable ? "Show chart" : "Show table"}
        </button>
      </div>

      {showTable ? (
        <table className="data-table">
          <thead><tr><th>k</th><th>Training accuracy</th><th>CV accuracy</th></tr></thead>
          <tbody>
            {data.map((d) => (
              <tr key={d.k} className={d.k === bestK ? "best" : ""}>
                <td>{d.k}{d.k === bestK ? " (chosen)" : ""}</td>
                <td>{(d.train_acc * 100).toFixed(1)}%</td>
                <td>{(d.cv_acc * 100).toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="chart-wrap">
          <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Accuracy against k for training and cross-validation"
               onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
            {yTicks.map((t) => (
              <g key={t}>
                <line className="grid" x1={M.left} x2={W - M.right} y1={y(t)} y2={y(t)} />
                <text className="axis" x={M.left - 8} y={y(t)} dy="0.32em" textAnchor="end">{Math.round(t * 100)}%</text>
              </g>
            ))}
            {xTicks.map((k) => (
              <text key={k} className="axis" x={x(k)} y={H - M.bottom + 18} textAnchor="middle">{k}</text>
            ))}
            <text className="axis" x={(M.left + W - M.right) / 2} y={H - 4} textAnchor="middle">k (number of neighbours)</text>

            {ks.includes(bestK) && <>
            <line className="best-line" x1={x(bestK)} x2={x(bestK)} y1={M.top} y2={H - M.bottom} />
            <text className="axis" x={x(bestK) + 4} y={M.top + 10}>chosen k = {bestK}</text>
            </>}

            {SERIES.map((s) => (
              <g key={s.key} className={s.cls}>
                <path className="line" d={path(s.key)} />
                {data.map((d) => <circle key={d.k} className="dot" cx={x(d.k)} cy={y(d[s.key])} r={4} />)}
              </g>
            ))}

            {hover && (
              <g>
                <line className="crosshair" x1={x(hover.k)} x2={x(hover.k)} y1={M.top} y2={H - M.bottom} />
                {SERIES.map((s) => (
                  <circle key={s.key} className={`dot hover ${s.cls}`} cx={x(hover.k)} cy={y(hover[s.key])} r={6} />
                ))}
              </g>
            )}
          </svg>
          {hover && (
            <div className="tooltip" style={{ left: `${(x(hover.k) / W) * 100}%` }}>
              <strong>k = {hover.k}</strong>
              {SERIES.map((s) => (
                <div key={s.key}><i className={`swatch ${s.cls}`} />{s.name}: {(hover[s.key] * 100).toFixed(1)}%</div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
