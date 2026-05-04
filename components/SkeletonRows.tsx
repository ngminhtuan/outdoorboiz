"use client";

export function SkeletonRows({ count = 8 }: { count?: number }) {
  const tdStyle: React.CSSProperties = {
    padding: "11px 14px",
    borderRight: "1px solid var(--border)",
    borderBottom: "1px solid var(--border)",
  };
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <tr key={i}>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 20 }} /></td>
          <td style={tdStyle}>
            <div className="skeleton" style={{ height: 13, width: 140 + (i % 4) * 20, marginBottom: 6 }} />
            <div className="skeleton" style={{ height: 10, width: 40 }} />
          </td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 90 }} /></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 40 }} /></td>
          <td style={tdStyle}><div style={{ display: "flex", gap: 3 }}>{[...Array(5)].map((_, j) => <div key={j} className="skeleton" style={{ width: 10, height: 10, borderRadius: "50%" }} />)}</div></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 120 }} /></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 60, borderRadius: 6 }} /></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 72 }} /></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 72 }} /></td>
          <td style={tdStyle}><div className="skeleton" style={{ height: 12, width: 50 }} /></td>
        </tr>
      ))}
    </>
  );
}
