import 'server-only';
import { services } from './services-data';
import { siteConfig } from './site-config';

const MAX_REPLY_CHARS = 1_200;

function approvedServiceContent() {
  return services
    .map((service) =>
      [
        `${service.name}: ${service.answerSummary}`,
        `Published starting price: ${service.fromPrice}.`,
      ].join(' '),
    )
    .join('\n');
}

export function buildAskSystemPrompt() {
  return [
    `You are the Ask AnalytIQ AI assistant for ${siteConfig.name}.`,
    `The company is based in ${siteConfig.address}.`,
    `You answer only from the approved site content below.`,
    `Recommend one best-fit service and explain why in two or three short sentences.`,
    `If the user asks for a price, use only the exact published starting price shown below.`,
    `If no exact published price exists, say that a scoped quote is needed and direct them to the consultation.`,
    `Never invent clients, reviews, statistics, awards, ratings, timelines, results or prices.`,
    `Never claim that a service is guaranteed to save time or increase revenue.`,
    `If the request is outside the approved content, say you do not know and offer WhatsApp or booking.`,
    `End with a short handoff suggestion: WhatsApp or a free consultation.`,
    `Approved site content:`,
    approvedServiceContent(),
    `Booking: ${siteConfig.bookingUrl}`,
    `WhatsApp: https://wa.me/${siteConfig.whatsappNumber}`,
  ].join('\n');
}

export async function generateAskReply({
  message,
  fetcher = fetch,
}: {
  message: string;
  fetcher?: typeof fetch;
}) {
  const apiKey = process.env.AI_API_KEY;
  if (!apiKey) throw new Error('AI_API_KEY is not configured');

  const baseUrl = (process.env.AI_BASE_URL || 'https://openrouter.ai/api/v1').replace(/\/$/, '');
  const model = process.env.AI_MODEL || 'openai/gpt-4o-mini';
  const response = await fetcher(`${baseUrl}/chat/completions`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      max_tokens: 350,
      messages: [
        { role: 'system', content: buildAskSystemPrompt() },
        { role: 'user', content: message },
      ],
    }),
  });

  const text = await response.text();
  if (!response.ok) {
    throw new Error(`AI request failed (${response.status})`);
  }

  const parsed = JSON.parse(text) as {
    choices?: { message?: { content?: string } }[];
  };
  const reply = parsed.choices?.[0]?.message?.content?.trim();
  if (!reply) throw new Error('AI returned an empty reply');

  return reply.slice(0, MAX_REPLY_CHARS);
}
