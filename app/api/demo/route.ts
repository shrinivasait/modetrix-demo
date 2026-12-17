import { checkBotId } from 'botid/server';
import { NextResponse } from 'next/server';
import { checkDemo } from '../../../lib/demo';
import { saveDemo } from '../../../lib/db';

export const runtime = 'nodejs';
export const maxDuration = 20;

export async function POST(request: Request) {
  if (!request.headers.get('content-type')?.startsWith('application/json')) return NextResponse.json({ error: 'type' }, { status: 415 });

  try {
    if ((await checkBotId()).isBot) return NextResponse.json({ error: 'bot' }, { status: 403 });
  } catch (e) {
    // a fault in the bot check must not lose a real enquiry
    console.error('demo: bot check unavailable', e instanceof Error ? e.message : 'unknown');
  }

  const raw = await request.text();
  if (raw.length > 20000) return NextResponse.json({ error: 'size' }, { status: 413 });
  let body: unknown;
  try { body = JSON.parse(raw); } catch { return NextResponse.json({ error: 'json' }, { status: 400 }); }

  // people never see this field, so a filled one is a bot
  if ((body as { website?: unknown } | null)?.website) return NextResponse.json({ error: 'bot' }, { status: 403 });

  const { data, errors } = checkDemo(body);
  if (Object.keys(errors).length) return NextResponse.json({ errors }, { status: 422 });

  try {
    await saveDemo(data);
  } catch (e) {
    // the code only: a database message can repeat what the visitor typed
    console.error('demo: not saved', (e as { code?: string }).code ?? (process.env.DATABASE_URL || process.env.POSTGRES_URL ? 'unknown' : 'DATABASE_URL is not set'));
    return NextResponse.json({ error: 'save' }, { status: 503 });
  }
  return NextResponse.json({ ok: true }, { status: 201 });
}
