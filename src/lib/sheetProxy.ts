const SHEET_API_URL = process.env.SHEET_API_URL
  || 'https://script.google.com/macros/s/AKfycbwONOvhUVVLeWWCt7fcTaOfWl1k5KoLqGRL-XQU8YsulLtLL0SWU6vHy_xxkIe43AYi/exec';

export async function fetchSheet(params: Record<string, string>) {
  const query = new URLSearchParams(params);
  const response = await fetch(`${SHEET_API_URL}?${query.toString()}`, {
    cache: 'no-store',
    redirect: 'follow'
  });
  const body = await response.text();
  try {
    return JSON.parse(body);
  } catch {
    return { success: false, error: 'Sheet API did not return JSON' };
  }
}
