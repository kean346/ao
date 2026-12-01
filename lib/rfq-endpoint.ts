import 'server-only';

export function getRfqEndpoint(): URL | undefined {
  const endpoint = process.env.AO_RFQ_ENDPOINT;
  if (!endpoint) return;

  try {
    const url = new URL(endpoint);
    if (url.protocol === 'https:' && !url.username && !url.password && !url.hash) return url;
  } catch {
    return;
  }
}
