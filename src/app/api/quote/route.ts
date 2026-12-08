import { google } from 'googleapis';
import { NextResponse } from 'next/server';

interface QuoteRequestBody {
  name?: string;
  phone?: string;
  city?: string;
  businessType?: string;
  quantityRequired?: string;
  deliveryTimeline?: string;
  selectedProduct?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as QuoteRequestBody;

    // 1. Validate required contact fields
    const name = body.name?.trim();
    const phone = body.phone?.trim();
    const city = body.city?.trim();

    if (!name || !phone || !city) {
      return NextResponse.json(
        { error: 'Name, phone number, and city are required.' },
        { status: 400 }
      );
    }

    const clientEmail = process.env.GOOGLE_CLIENT_EMAIL;
    const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n');
    const sheetId = process.env.GOOGLE_SHEET_ID;

    if (!clientEmail || !privateKey || !sheetId || sheetId === 'your_google_sheet_id_here') {
      return NextResponse.json(
        { error: 'Google Sheet configuration is incomplete. Please set GOOGLE_SHEET_ID.' },
        { status: 500 }
      );
    }

    // 2. Authenticate with Google using Service Account
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: clientEmail,
        private_key: privateKey,
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    // 3. Append a new row matching columns A through H in Sheet1
    // Columns: Timestamp | Name | Phone Number | City | Business Type | Quantity Required | Delivery Timeline | Interested Product
    await sheets.spreadsheets.values.append({
      spreadsheetId: sheetId,
      range: 'Sheet1!A:H',
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [
          [
            new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
            name,
            phone,
            city,
            body.businessType?.trim() || '—',
            body.quantityRequired?.trim() || '—',
            body.deliveryTimeline?.trim() || '—',
            body.selectedProduct?.trim() || 'General Wholesale Enquiry',
          ],
        ],
      },
    });

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('[Google Sheets API Error]:', message);
    return NextResponse.json(
      { error: 'Failed to save quote request. Please try again or contact us on WhatsApp.' },
      { status: 500 }
    );
  }
}
