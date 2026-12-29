import { sendLeadEmail } from '../../../src/lib/sendLeadEmail';
import { validateLead } from '../../../src/lib/leads';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = validateLead(body);

    if (result.ok === false) {
      return Response.json(
        { success: false, error: result.error, fieldErrors: result.fieldErrors },
        { status: 400 }
      );
    }

    await sendLeadEmail(result.lead);
    return Response.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Could not send enquiry.';
    console.error('Lead email failed:', message);
    return Response.json(
      { success: false, error: 'Could not send your enquiry right now. Please WhatsApp or call us.' },
      { status: 500 }
    );
  }
}
