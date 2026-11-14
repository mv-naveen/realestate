import { fetchSheet } from '../../../src/lib/sheetProxy';

export async function GET() {
  const data = await fetchSheet({ dropdowns: '1' });
  if (!data.dropdowns) {
    return Response.json({
      success: false,
      error: 'The sheet web app has no dropdowns yet. Deploy the latest code.gs, then try again.'
    });
  }
  return Response.json(data);
}
