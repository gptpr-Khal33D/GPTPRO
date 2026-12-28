import { NextResponse } from 'next/server';

export function corsHeaders(origin = '*') {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };
}

export function preflight() {
  return new NextResponse(null, { status: 204, headers: corsHeaders() });
}

export function json(data: unknown, init?: number) {
  return NextResponse.json(data, { status: init ?? 200, headers: corsHeaders() });
}

export function jsonError(message: string, status = 400) {
  return NextResponse.json({ error: message }, { status, headers: corsHeaders() });
}
