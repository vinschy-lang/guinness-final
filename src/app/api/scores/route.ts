{\rtf1\ansi\ansicpg1252\cocoartf2822
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 import \{ NextResponse \} from "next/server";\
export const revalidate = 0;\
export async function GET() \{\
  const upstream = process.env.SCORES_UPSTREAM!;\
  try \{\
    const res = await fetch(upstream, \{ cache: "no-store" \});\
    if (!res.ok) return NextResponse.json(\{ error: `Upstream $\{res.status\}` \}, \{ status: 500 \});\
    const data = await res.json();\
    return NextResponse.json(data, \{ status: 200 \});\
  \} catch (e: any) \{\
    return NextResponse.json(\{ error: e?.message || "fetch failed" \}, \{ status: 500 \});\
  \}\
\}}