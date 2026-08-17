export function SectionHead({ eyebrow, title, children }) {
  return (
    <div className="section-head">
      <span className="label">{eyebrow}</span>
      <div className="section-head-row">
        <h2>{title}</h2>
        {children ? <p>{children}</p> : null}
      </div>
    </div>
  );
}

export function DataTable({ headers, rows }) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {headers.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i}>
            {row.map((cell, j) => (
              <td key={j}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Callout({ children, warn = false }) {
  return <div className={`callout${warn ? " warn" : ""}`}>{children}</div>;
}

export function Figure({ src, alt, caption }) {
  return (
    <figure className="figure">
      <img src={src} alt={alt} loading="lazy" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function Chips({ items }) {
  return (
    <div className="chips">
      {items.map((chip) => (
        <span key={chip} className={`chip${typeof chip === "object" && chip.hot ? " hot" : ""}`}>
          {typeof chip === "object" ? chip.label : chip}
        </span>
      ))}
    </div>
  );
}

export function SeverityPills() {
  const sevs = ["critical", "high", "medium", "low", "info"];
  return (
    <div className="pill-row">
      {sevs.map((s) => (
        <span key={s} className={`sev ${s}`}>
          {s}
        </span>
      ))}
    </div>
  );
}
