"use client";

import { Restaurant } from "@/lib/types";
import { RatingDisplay } from "./RatingDisplay";
import { SkeletonRows } from "./SkeletonRows";

const COL_NULL = <span style={{ color: "var(--text-muted)" }}>—</span>;

function truncate(str: string | null, max: number): string | null {
  if (!str) return null;
  return str.length > max ? str.slice(0, max) + "…" : str;
}

interface Props {
  restaurants: Restaurant[];
  loading: boolean;
  initialLoading: boolean;
  error: string | null;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
  hasMore: boolean;
  totalLoaded?: number;
}

export function RestaurantTable({
  restaurants,
  loading,
  initialLoading,
  error,
  sentinelRef,
  hasMore,
  totalLoaded,
}: Props) {
  const cols = [
    { key: "#",           label: "#",           width: 44  },
    { key: "name",        label: "Restaurant",  width: 200 },
    { key: "description", label: "Description", width: 150 },
    { key: "totalReview", label: "Reviews",     width: 88  },
    { key: "rating",      label: "Rating /5",   width: 120 },
    { key: "address",     label: "Address",     width: 200 },
    { key: "category",    label: "Category",    width: 110 },
    { key: "latitude",    label: "Latitude",    width: 100 },
    { key: "longitude",   label: "Longitude",   width: 100 },
    { key: "lastUpdated", label: "Last Updated",width: 100 },
  ];

  const thStyle: React.CSSProperties = {
    padding: "11px 14px",
    textAlign: "left",
    fontSize: "0.68rem",
    fontWeight: 600,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--text-muted)",
    whiteSpace: "nowrap",
    borderRight: "1px solid var(--border)",
  };

  return (
    <div style={{ background: "var(--surface)", borderRadius: 12, border: "1px solid var(--border-strong)", overflow: "hidden", boxShadow: "0 1px 4px #00000008" }}>
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 1100 }}>
          <thead>
            <tr style={{ background: "var(--surface-2)", borderBottom: "1px solid var(--border-strong)" }}>
              {cols.map((col) => (
                <th key={col.key} style={{ ...thStyle, minWidth: col.width }}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {initialLoading ? (
              <SkeletonRows count={12} />
            ) : error ? (
              <tr>
                <td colSpan={10} style={{ padding: "60px 24px", textAlign: "center" }}>
                  <div style={{ color: "var(--red)", fontSize: "0.9rem" }}>⚠ {error}</div>
                  <div style={{ color: "var(--text-muted)", fontSize: "0.8rem", marginTop: 8 }}>
                    Check your network or try again later.
                  </div>
                </td>
              </tr>
            ) : restaurants.length === 0 ? (
              <tr>
                <td colSpan={10} style={{ padding: "60px 24px", textAlign: "center", color: "var(--text-muted)" }}>
                  No restaurants found.
                </td>
              </tr>
            ) : (
              restaurants.map((r, i) => {
                const tdBase: React.CSSProperties = {
                  padding: "11px 14px",
                  borderRight: "1px solid var(--border)",
                  borderBottom: "1px solid var(--border)",
                  verticalAlign: "middle",
                };
                return (
                  <tr
                    key={r.id}
                    className="restaurant-row fade-in"
                    style={{ background: i % 2 === 0 ? "transparent" : "var(--row-alt)" }}
                  >
                    {/* # */}
                    <td style={{ ...tdBase, fontSize: "0.72rem", color: "var(--text-muted)", fontVariantNumeric: "tabular-nums", textAlign: "right" }}>
                      {i + 1}
                    </td>

                    {/* Name */}
                    <td style={{ ...tdBase }}>
                      {r.detailUrl ? (
                        <a
                          href={`https://www.foody.vn${r.detailUrl}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="row-name"
                          style={{ fontSize: "0.83rem", fontWeight: 500, color: "var(--text-primary)", textDecoration: "none", display: "block", lineHeight: 1.4 }}
                        >
                          {r.name ?? COL_NULL}
                        </a>
                      ) : (
                        <span className="row-name" style={{ fontSize: "0.83rem", fontWeight: 500, display: "block", lineHeight: 1.4 }}>
                          {r.name ?? COL_NULL}
                        </span>
                      )}
                      {r.isOpening !== null && (
                        <span style={{
                          display: "inline-block", marginTop: 4,
                          fontSize: "0.62rem", fontWeight: 600, letterSpacing: "0.05em",
                          padding: "1px 6px", borderRadius: 4,
                          background: r.isOpening ? "#16a34a18" : "#dc262618",
                          color: r.isOpening ? "var(--green)" : "var(--red)",
                        }}>
                          {r.isOpening ? "OPEN" : "CLOSED"}
                        </span>
                      )}
                    </td>

                    {/* Description */}
                    <td style={{ ...tdBase, fontSize: "0.78rem", color: "var(--text-secondary)" }}>
                      <span title={r.description ?? undefined}>
                        {truncate(r.description, 38) ?? COL_NULL}
                      </span>
                    </td>

                    {/* Reviews */}
                    <td style={{ ...tdBase, fontSize: "0.8rem", fontVariantNumeric: "tabular-nums", color: "var(--text-secondary)", textAlign: "right" }}>
                      {r.totalReview !== null ? (
                        <span style={{ display: "flex", alignItems: "center", justifyContent: "flex-end", gap: 4 }}>
                          <svg width="11" height="11" viewBox="0 0 16 16" fill="var(--text-muted)">
                            <path d="M2 2h12a1 1 0 011 1v8a1 1 0 01-1 1H9l-3 3v-3H2a1 1 0 01-1-1V3a1 1 0 011-1z" />
                          </svg>
                          {r.totalReview.toLocaleString("en-US")}
                        </span>
                      ) : COL_NULL}
                    </td>

                    {/* Rating */}
                    <td style={{ ...tdBase }}>
                      <RatingDisplay value={r.rating} />
                    </td>

                    {/* Address */}
                    <td style={{ ...tdBase, fontSize: "0.76rem", color: "var(--text-secondary)" }}>
                      <span title={r.address ?? undefined}>
                        {truncate(r.address, 48) ?? COL_NULL}
                      </span>
                    </td>

                    {/* Category */}
                    <td style={{ ...tdBase }}>
                      {r.category ? (
                        <span style={{
                          fontSize: "0.7rem", padding: "3px 8px", borderRadius: 6,
                          background: "var(--accent-muted)", color: "var(--accent)",
                          fontWeight: 500, whiteSpace: "nowrap",
                          border: "1px solid color-mix(in srgb, var(--accent) 20%, transparent)",
                        }}>
                          {truncate(r.category, 20)}
                        </span>
                      ) : COL_NULL}
                    </td>

                    {/* Latitude */}
                    <td style={{ ...tdBase, fontSize: "0.75rem", color: "var(--text-secondary)", fontVariantNumeric: "tabular-nums", fontFamily: "monospace" }}>
                      {r.latitude !== null ? (
                        <a
                          href={`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open in Google Maps"
                          style={{ color: "inherit", textDecoration: "none" }}
                          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "inherit")}
                        >
                          {r.latitude.toFixed(6)}
                        </a>
                      ) : COL_NULL}
                    </td>

                    {/* Longitude */}
                    <td style={{ ...tdBase, fontSize: "0.75rem", color: "var(--text-secondary)", fontVariantNumeric: "tabular-nums", fontFamily: "monospace" }}>
                      {r.longitude !== null ? (
                        <a
                          href={`https://www.google.com/maps?q=${r.latitude},${r.longitude}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="Open in Google Maps"
                          style={{ color: "inherit", textDecoration: "none" }}
                          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.color = "var(--accent)")}
                          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.color = "inherit")}
                        >
                          {r.longitude.toFixed(6)}
                        </a>
                      ) : COL_NULL}
                    </td>

                    {/* Last Updated */}
                    <td style={{ ...tdBase, fontSize: "0.76rem", color: "var(--text-muted)" }}>
                      {r.lastUpdated ?? COL_NULL}
                    </td>
                  </tr>
                );
              })
            )}
            {!initialLoading && loading && <SkeletonRows count={6} />}
          </tbody>
        </table>
      </div>

      {/* Sentinel */}
      <div ref={sentinelRef} style={{ height: 1 }} />

      {/* Footer */}
      {!initialLoading && (
        <div style={{ padding: "11px 18px", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>
            {totalLoaded !== undefined && totalLoaded !== restaurants.length
              ? `${restaurants.length} results / ${totalLoaded} loaded`
              : `${restaurants.length} restaurants loaded`}
          </span>
          {loading && (
            <span style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.76rem", color: "var(--text-secondary)" }}>
              <span className="spinner" />
              Loading more…
            </span>
          )}
          {!hasMore && !loading && restaurants.length > 0 && (
            <span style={{ fontSize: "0.76rem", color: "var(--text-muted)" }}>✓ All loaded</span>
          )}
        </div>
      )}
    </div>
  );
}
