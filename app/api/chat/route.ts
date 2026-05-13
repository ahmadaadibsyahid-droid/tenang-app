import Anthropic from '@anthropic-ai/sdk';
import { TENANG_SYSTEM_PROMPT } from '@/lib/prompts';
import { detectCrisis, CRISIS_RESOURCES } from '@/lib/crisis-detect';
import { NextRequest } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return Response.json(
      { error: 'ANTHROPIC_API_KEY tak set. Sila tambah dalam .env.local — lihat .env.local.example.' },
      { status: 500 }
    );
  }

  let body: { messages?: Array<{ role: 'user' | 'assistant'; content: string }> } = {};
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'Invalid JSON body.' }, { status: 400 });
  }

  const messages = body.messages ?? [];
  const lastUser = [...messages].reverse().find((m) => m.role === 'user');
  const lastUserText = lastUser?.content ?? '';

  // Crisis detection runs BEFORE any Claude call
  const crisis = detectCrisis(lastUserText);
  if (crisis.level === 'high') {
    return Response.json({
      type: 'crisis',
      level: 'high',
      replies: [
        'Saya dengar awak. Apa yang awak rasa sekarang tu real dan berat. 💛',
        'Saya nak awak cakap dengan manusia sebenar sekarang. Bukan sebab saya tak nak dengar — sebab awak deserve more than just me malam ni.',
        `Tekan untuk call Befrienders: ${CRISIS_RESOURCES.befrienders_kl.phone} — 24/7, free, confidential.`,
        'Saya tak akan tinggal awak. Bila awak dah cakap dengan mereka, balik sini ya. Saya tunggu.',
      ],
      resources: CRISIS_RESOURCES,
    });
  }

  const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

  try {
    const stream = await anthropic.messages.create({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 400,
      system: TENANG_SYSTEM_PROMPT,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
      stream: true,
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta' &&
              event.delta.text
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
        } finally {
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'X-Tenang-Type': crisis.level === 'medium' ? 'caution' : 'normal',
        'Cache-Control': 'no-cache, no-transform',
        'X-Accel-Buffering': 'no',
      },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Claude API error:', message);
    return Response.json(
      { error: `Claude API error: ${message}. Periksa API key dalam .env.local.` },
      { status: 500 }
    );
  }
}
