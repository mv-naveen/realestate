import { fetchSheet } from '../../../src/lib/sheetProxy';

const LISTING_PARAMS = ['category', 'zone', 'price', 'bhk', 'q', 'sort'];

export async function GET(request: Request) {
  const incoming = new URL(request.url).searchParams;
  const params: Record<string, string> = {};
  LISTING_PARAMS.forEach((key) => {
    const value = incoming.get(key);
    if (value && value !== 'all') params[key] = value;
  });
  const data = await fetchSheet(params);
  return Response.json(data);
}
