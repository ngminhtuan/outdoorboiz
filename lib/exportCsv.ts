import { Restaurant } from "./types";

export function exportToCsv(restaurants: Restaurant[], filename = "restaurants.csv") {
  const headers = [
    "Tên",
    "Mô tả",
    "Tổng lượt review",
    "Rating (/5)",
    "Longitude",
    "Latitude",
    "Địa chỉ",
    "Danh mục",
    "Cập nhật lần cuối",
  ];

  const escape = (v: string | number | null) => {
    if (v === null || v === undefined) return "";
    const str = String(v);
    if (str.includes(",") || str.includes('"') || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const rows = restaurants.map((r) => [
    escape(r.name),
    escape(r.description),
    escape(r.totalReview),
    escape(r.rating),
    escape(r.longitude),
    escape(r.latitude),
    escape(r.address),
    escape(r.category),
    escape(r.lastUpdated),
  ]);

  const csv = [headers.map(escape).join(","), ...rows.map((r) => r.join(","))].join("\n");

  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
