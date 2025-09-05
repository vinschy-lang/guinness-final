{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ NextResponse \} from "next/server";\
export const revalidate = 0;\
export async function POST(req: Request) \{\
  const upstream = process.env.VOTE_UPSTREAM!;\
  const body = await req.json().catch(() => (\{\}));\
  try \{\
    const res = await fetch(upstream, \{\
      method: "POST",\
      headers: \{ "Content-Type": "application/json" \},\
      body: JSON.stringify(body),\
      cache: "no-store",\
    \});\
    const text = await res.text();\
    try \{ return NextResponse.json(JSON.parse(text), \{ status: res.status \}); \}\
    catch \{ return new NextResponse(text, \{ status: res.status, headers: \{ "Content-Type": "application/json" \} \}); \}\
  \} catch (e: any) \{\
    return NextResponse.json(\{ error: e?.message || "vote failed" \}, \{ status: 500 \});\
  \}\
\}}