'use server';

import { quoteErrors, textLimits, type Errors } from '@/lib/quote';
import { getRfqEndpoint } from '@/lib/rfq-endpoint';

type Result = { status: 'sent' | 'failed' } | { status: 'invalid'; errors: Errors };

export async function submitQuote(data: FormData): Promise<Result> {
  const endpoint = getRfqEndpoint();
  if (!endpoint) return { status: 'failed' };
  const errors = quoteErrors(data);
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  const message = new FormData();
  for (const field of Object.keys(textLimits)) {
    message.set(field, String(data.get(field) ?? '').trim());
  }
  const attachment = data.get('document');
  if (attachment && typeof attachment !== 'string' && attachment.name) {
    const prefix = new Uint8Array(await attachment.slice(0, 5).arrayBuffer());
    const expected = attachment.name.toLowerCase().endsWith('.pdf')
      ? [0x25, 0x50, 0x44, 0x46, 0x2d]
      : [0x50, 0x4b, 0x03, 0x04];
    if (!expected.every((byte, index) => prefix[index] === byte)) {
      return { status: 'invalid', errors: { document: 'Choose a valid PDF, DOCX or XLSX document.' } };
    }
    message.set('document', attachment);
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: message,
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
      headers: process.env.AO_RFQ_TOKEN ? { Authorization: `Bearer ${process.env.AO_RFQ_TOKEN}` } : {},
    });
    return { status: response.ok ? 'sent' : 'failed' };
  } catch {
    return { status: 'failed' };
  }
}
