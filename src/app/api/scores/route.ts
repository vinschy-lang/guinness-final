import { NextResponse } from "next/server";

export const revalidate = 0;

export async function GET() {
  const upstream = process.env.SCORES_UPSTREAM;
  if (!upstream) {
    return NextResponse.json({ error: "SCORES_UPSTREAM not set" }, { status: 500 });
  }

  try {
    const res = await fetch(upstream, { cache: "no-store" });
    if (!res.ok) {
      return NextResponse.json({ error: `Upstream ${res.status}` }, { status: 502 });
    }
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "fetch failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}