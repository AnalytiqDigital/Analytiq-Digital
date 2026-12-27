import { NextRequest, NextResponse } from 'next/server';
import { generateAskReply } from '@/lib/ask-analytiq';

export const runtime = 'nodejs';

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 10;
const MAX_MESSAGE_LENGTH = 500;
const rateLimit = new Map<string, { count: number; resetAt: number }>();

function getClientKey(request: NextRequest) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'unknown'
  );
}

function isRateLimited(key: string) {
  const now = Date.now();
  const entry = rateLimit.get(key);

  if (!entry || entry.resetAt <= now) {
    rateLimit.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  if (entry.count > RATE_LIMIT_MAX) return true;
  return false;
}

export async function POST(request: NextRequest) {
  if (isRateLimited(getClientKey(request))) {
    return NextResponse.json(
      { error: 'Too many requests. Please wait a minute and try again.' },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || !('message' in body) || typeof body.message !== 'string') {
    return NextResponse.json({ error: 'A message is required.' }, { status: 400 });
  }

  const message = body.message.trim();
  if (!message) {
    return NextResponse.json({ error: 'A message is required.' }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return NextResponse.json(
      { error: `The message must be ${MAX_MESSAGE_LENGTH} characters or fewer.` },
      { status: 400 },
    );
  }

  try {
    const reply = await generateAskReply({ message });
    return NextResponse.json({ reply });
  } catch (error) {
    if (error instanceof Error && error.message === 'AI_API_KEY is not configured') {
      return NextResponse.json(
        { error: 'The AI assistant is not configured yet. Please use WhatsApp or booking instead.' },
        { status: 503 },
      );
    }
    return NextResponse.json(
      { error: 'The AI assistant could not answer right now. Please use WhatsApp or booking.' },
      { status: 502 },
    );
  }
}
