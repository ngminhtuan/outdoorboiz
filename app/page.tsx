"use client";

import { useMemo, useState } from "react";
import { useFoody } from "@/hooks/useFoody";
import { useInfiniteScroll } from "@/hooks/useInfiniteScroll";
import { RestaurantTable } from "@/components/RestaurantTable";
import { FilterBar } from "@/components/FilterBar";
import { exportToCsv } from "@/lib/exportCsv";
import { Restaurant } from "@/lib/types";

type SortKey = keyof Pick<Restaurant, "name" | "rating" | "totalReview">;

export default function Home() {
  const { restaurants, loading, initialLoading, error, hasMore, loadMore } = useFoody();
  const sentinelRef = useInfiniteScroll(loadMore, hasMore && !loading);

  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState<boolean | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("rating");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");

  const handleSort = (key: string) => {
    const k = key as SortKey;
    if (sortKey === k) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(k); setSortDir("desc"); }
  };

  const filtered = useMemo(() => {
    let list = [...restaurants];
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((r) =>
        r.name?.toLowerCase().includes(q) ||
        r.address?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q) ||
        r.category?.toLowerCase().includes(q)
      );
    }
    if (filterOpen !== null) list = list.filter((r) => r.isOpening === filterOpen);
    list.sort((a, b) => {
      const av = a[sortKey] ?? (sortDir === "asc" ? Infinity : -Infinity);
      const bv = b[sortKey] ?? (sortDir === "asc" ? Infinity : -Infinity);
      if (typeof av === "string" && typeof bv === "string")
        return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
      return sortDir === "asc" ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });
    return list;
  }, [restaurants, search, filterOpen, sortKey, sortDir]);

  const stats = useMemo(() => {
    const withRating = restaurants.filter((r) => r.rating !== null);
    return {
      total: restaurants.length,
      open: restaurants.filter((r) => r.isOpening).length,
      rated: withRating.length,
      avgRating: withRating.length > 0
        ? (withRating.reduce((s, r) => s + (r.rating ?? 0), 0) / withRating.length).toFixed(2)
        : "—",
    };
  }, [restaurants]);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", padding: "0 0 80px" }}>

      {/* ── Header ── */}
      <header style={{
        borderBottom: "1px solid var(--border-strong)",
        background: "var(--header-bg)",
        position: "sticky", top: 0, zIndex: 50,
        backdropFilter: "blur(16px)",
        boxShadow: "0 1px 0 var(--border-strong)",
      }}>
        <div style={{
          maxWidth: 1400, margin: "0 auto", padding: "0 24px",
          height: 60, display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: "0.06em", color: "var(--accent)", lineHeight: 1 }}>
              FOODY
            </span>
            <span style={{ width: 1, height: 20, background: "var(--border-strong)" }} />
            <span style={{ fontSize: "0.82rem", color: "var(--text-secondary)", fontWeight: 300 }}>
              Restaurant Explorer · Ho Chi Minh City
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            {!initialLoading && (
              <div style={{ fontSize: "0.78rem", color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{
                  width: 7, height: 7, borderRadius: "50%",
                  background: loading ? "var(--accent)" : "var(--green)",
                  boxShadow: loading ? "0 0 0 3px #e8440f20" : "0 0 0 3px #16a34a20",
                  display: "inline-block",
                }} />
                {loading ? "Loading…" : `${restaurants.length} loaded`}
              </div>
            )}
            <a href="https://www.foody.vn/ho-chi-minh/quan-an" target="_blank" rel="noopener noreferrer"
              style={{ fontSize: "0.75rem", padding: "6px 12px", borderRadius: 6, border: "1px solid var(--border-strong)", color: "var(--text-secondary)", textDecoration: "none", fontWeight: 500 }}>
              foody.vn ↗
            </a>
          </div>
        </div>
      </header>

      {/* ── Main ── */}
      <main style={{ maxWidth: 1400, margin: "0 auto", padding: "32px 24px 0" }}>

        {/* Title */}
        <div style={{ marginBottom: 28 }}>
          <h1 style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.4rem, 5vw, 3.8rem)", letterSpacing: "0.04em", lineHeight: 0.95, color: "var(--text-primary)", marginBottom: 10 }}>
            RESTAURANTS{" "}
            <span style={{ color: "transparent", WebkitTextStroke: "1.5px var(--accent)" }}>HCM</span>
          </h1>
          <p style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: 300 }}>
            Data from <span style={{ color: "var(--accent)" }}>foody.vn</span> · Scroll down to load more
          </p>
        </div>

        {/* Stats bar */}
        {!initialLoading && stats.total > 0 && (
          <div style={{ display: "flex", gap: 28, marginBottom: 20, padding: "14px 20px", background: "var(--surface)", borderRadius: 10, border: "1px solid var(--border-strong)", flexWrap: "wrap", boxShadow: "0 1px 3px #00000008" }}>
            {[
              { label: "Total restaurants", value: stats.total, color: "var(--text-primary)" },
              { label: "Currently open",    value: stats.open,  color: "var(--green)" },
              { label: "With ratings",      value: stats.rated, color: "var(--accent)" },
              { label: "Avg. rating",       value: stats.avgRating, color: "var(--text-primary)" },
            ].map(stat => (
              <div key={stat.label} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span style={{ fontSize: "1.2rem", fontWeight: 600, color: stat.color, fontVariantNumeric: "tabular-nums" }}>
                  {stat.value}
                </span>
                <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.07em" }}>
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Filter bar */}
        {!initialLoading && (
          <FilterBar
            search={search} onSearch={setSearch}
            filterOpen={filterOpen} onFilterOpen={setFilterOpen}
            sortKey={sortKey} sortDir={sortDir} onSort={handleSort}
            total={restaurants.length} filtered={filtered.length}
            onExport={() => exportToCsv(filtered, "foody-restaurants.csv")}
          />
        )}

        {/* Table */}
        <RestaurantTable
          restaurants={filtered} loading={loading}
          initialLoading={initialLoading} error={error}
          sentinelRef={sentinelRef} hasMore={hasMore}
          totalLoaded={restaurants.length}
        />
      </main>
    </div>
  );
}
