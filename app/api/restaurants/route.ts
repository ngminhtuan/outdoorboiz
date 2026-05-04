import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const page = searchParams.get("page") ?? "1";

  const url = new URL("https://www.foody.vn/ho-chi-minh/quan-an");
  url.searchParams.set("ds", "Restaurant");
  url.searchParams.set("vt", "row");
  url.searchParams.set("st", "7");
  url.searchParams.set("c", "3");
  url.searchParams.set("page", page);
  url.searchParams.set("provinceId", "217");
  url.searchParams.set("categoryId", "3");
  url.searchParams.set("append", "false");

  try {
    const res = await fetch(url.toString(), {
      headers: {
        "Accept": "application/json, text/javascript, */*; q=0.01",
        "X-Requested-With": "XMLHttpRequest",
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
        "Referer": "https://www.foody.vn/ho-chi-minh/quan-an",
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: `Upstream error: ${res.status}` },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (err) {
    console.error("Foody API fetch error:", err);
    return NextResponse.json(
      { error: "Failed to fetch from foody.vn" },
      { status: 500 }
    );
  }
}
