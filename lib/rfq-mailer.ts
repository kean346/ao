import 'server-only';

export function getRfqMailer() {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.AO_RFQ_FROM?.trim();
  if (apiKey && from) {
    return { apiKey, from };
  }
}
