import { NextResponse } from "next/server";

export const revalidate = 0;

export async function POST(req: Request) {
  const upstream = process.env.VOTE_UPSTREAM;
  if (!upstream) {
    return NextResponse.json({ error: "VOTE_UPSTREAM not set" }, { status: 500 });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    body = {};
  }

  try {
    const res = await fetch(upstream, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    // upstream may return text or JSON
    const text = await res.text();
    try {
      const json = JSON.parse(text);
      return NextResponse.json(json, { status: res.status });
    } catch {
      return new NextResponse(text, {
        status: res.status,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (e: unknown) {
    const msg = e instanceof Error ? e.message : "vote failed";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}