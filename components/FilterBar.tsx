"use client";

interface Props {
  search: string;
  onSearch: (v: string) => void;
  filterOpen: boolean | null;
  onFilterOpen: (v: boolean | null) => void;
  sortKey: string;
  sortDir: "asc" | "desc";
  onSort: (key: string) => void;
  total: number;
  filtered: number;
  onExport: () => void;
}

const SORT_OPTIONS = [
  { key: "name", label: "Name" },
  { key: "rating", label: "Rating" },
  { key: "totalReview", label: "Reviews" },
];

export function FilterBar({
  search,
  onSearch,
  filterOpen,
  onFilterOpen,
  sortKey,
  sortDir,
  onSort,
  total,
  filtered,
  onExport,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        marginBottom: 16,
        flexWrap: "wrap",
        alignItems: "center",
      }}
    >
      {/* Search */}
      <div style={{ position: "relative", flex: "1 1 240px", minWidth: 200 }}>
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="var(--text-muted)"
          style={{ position: "absolute", left: 11, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
        >
          <path d="M11.742 10.344a6.5 6.5 0 10-1.397 1.398l3.85 3.85a1 1 0 001.415-1.415l-3.868-3.833zm-5.242 1.156a5 5 0 110-10 5 5 0 010 10z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search by name, address, description…"
          style={{
            width: "100%",
            padding: "8px 12px 8px 32px",
            background: "var(--surface)",
            border: "1px solid var(--border-strong)",
            borderRadius: 8,
            color: "var(--text-primary)",
            fontSize: "0.82rem",
            outline: "none",
            transition: "border-color 0.15s",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--accent)")}
          onBlur={(e) => (e.target.style.borderColor = "var(--border-strong)")}
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            style={{
              position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
              background: "none", border: "none", cursor: "pointer",
              color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1, padding: 2,
            }}
          >
            ×
          </button>
        )}
      </div>

      {/* Open/Closed filter */}
      <div style={{ display: "flex", gap: 4 }}>
        {(
          [
            { v: null,  label: "All" },
            { v: true,  label: "Open" },
            { v: false, label: "Closed" },
          ] as { v: boolean | null; label: string }[]
        ).map(({ v, label }) => {
          const active = filterOpen === v;
          return (
            <button
              key={String(v)}
              onClick={() => onFilterOpen(v)}
              style={{
                padding: "7px 12px",
                borderRadius: 7,
                border: `1px solid ${active ? "var(--accent)" : "var(--border-strong)"}`,
                background: active ? "var(--accent-muted)" : "var(--surface)",
                color: active ? "var(--accent)" : "var(--text-secondary)",
                fontSize: "0.78rem",
                cursor: "pointer",
                fontWeight: active ? 600 : 400,
                transition: "all 0.15s",
                whiteSpace: "nowrap",
              }}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* Sort */}
      <div style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
          Sort by:
        </span>
        {SORT_OPTIONS.map(({ key, label }) => {
          const active = sortKey === key;
          return (
            <button
              key={key}
              onClick={() => onSort(key)}
              style={{
                padding: "7px 10px",
                borderRadius: 7,
                border: `1px solid ${active ? "var(--accent)" : "var(--border-strong)"}`,
                background: active ? "var(--accent-muted)" : "var(--surface)",
                color: active ? "var(--accent)" : "var(--text-secondary)",
                fontSize: "0.78rem",
                cursor: "pointer",
                display: "flex", alignItems: "center", gap: 4,
                transition: "all 0.15s",
                whiteSpace: "nowrap",
              }}
            >
              {label}
              {active && (
                <span style={{ fontSize: "0.65rem" }}>
                  {sortDir === "asc" ? "↑" : "↓"}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Result count */}
      {search || filterOpen !== null ? (
        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", whiteSpace: "nowrap" }}>
          {filtered} / {total} results
        </span>
      ) : null}

      {/* Export */}
      <button
        onClick={onExport}
        title="Export CSV"
        style={{
          padding: "7px 14px",
          borderRadius: 7,
          border: "1px solid var(--border-strong)",
          background: "var(--surface)",
          color: "var(--text-secondary)",
          fontSize: "0.78rem",
          cursor: "pointer",
          display: "flex", alignItems: "center", gap: 6,
          transition: "all 0.15s",
          whiteSpace: "nowrap",
        }}
        onMouseEnter={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "var(--accent)";
          el.style.color = "var(--accent)";
        }}
        onMouseLeave={(e) => {
          const el = e.currentTarget;
          el.style.borderColor = "var(--border-strong)";
          el.style.color = "var(--text-secondary)";
        }}
      >
        <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
          <path d="M8 12l-4-4h2.5V4h3v4H12L8 12zm-6 2h12v1.5H2V14z" />
        </svg>
        Export CSV
      </button>
    </div>
  );
}
