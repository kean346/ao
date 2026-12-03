'use server';

import { quoteErrors, textLimits, type Errors } from '@/lib/quote';
import { services, siteConfig } from '@/lib/config';
import { getRfqMailer } from '@/lib/rfq-mailer';

type Result = { status: 'sent' | 'failed' } | { status: 'invalid'; errors: Errors };

export async function submitQuote(data: FormData): Promise<Result> {
  const mailer = getRfqMailer();
  if (!mailer) return { status: 'failed' };
  const errors = quoteErrors(data);
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  const fields = Object.fromEntries(
    Object.keys(textLimits).map(field => [field, String(data.get(field) ?? '').trim()]),
  );
  const service = services.find(item => item.slug === fields.service)?.title ?? fields.service;
  const attachment = data.get('document');

  try {
    let attachments: { filename: string; content: string }[] | undefined;
    if (attachment && typeof attachment !== 'string' && attachment.name) {
      const content = Buffer.from(await attachment.arrayBuffer());
      const expected = attachment.name.toLowerCase().endsWith('.pdf')
        ? [0x25, 0x50, 0x44, 0x46, 0x2d]
        : [0x50, 0x4b, 0x03, 0x04];
      if (!expected.every((byte, index) => content[index] === byte)) {
        return { status: 'invalid', errors: { document: 'Choose a valid PDF, DOCX or XLSX document.' } };
      }
      attachments = [{
        filename: `quote-attachment.${attachment.name.split('.').pop()?.toLowerCase()}`,
        content: content.toString('base64'),
      }];
    }

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      body: JSON.stringify({
        from: mailer.from,
        to: [siteConfig.email],
        reply_to: fields.email,
        subject: 'Website quote request',
        text: [
          `Name: ${fields.fullName}`,
          `Company: ${fields.organisation}`,
          `Email: ${fields.email}`,
          `Phone: ${fields.phone}`,
          `Service: ${service}`,
          `Estimated quantities: ${fields.quantities}`,
          `Delivery destination: ${fields.destination}`,
          `Required date: ${fields.requiredDate}`,
          `Specifications:\n${fields.specifications}`,
          `Notes:\n${fields.notes || 'None'}`,
        ].join('\n\n'),
        attachments,
      }),
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
      headers: {
        Authorization: `Bearer ${mailer.apiKey}`,
        'Content-Type': 'application/json',
      },
    });
    return { status: response.ok ? 'sent' : 'failed' };
  } catch {
    return { status: 'failed' };
  }
}
