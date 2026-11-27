import { client } from '@/sanity/client';
import { NextResponse } from 'next/server';

export async function POST(req) {
  try {
    const data = await req.json();

    // Validate required fields
    if (!data.name || !data.phone) {
      return NextResponse.json(
        { success: false, error: 'Name and phone are required.' },
        { status: 400 }
      );
    }

    if (!process.env.SANITY_API_TOKEN) {
      console.error(
        '⛔ SANITY_API_TOKEN is not set in .env.local — lead was NOT saved to Sanity!\n' +
        '   → Go to sanity.io/manage → project 2uh77idu → API → Tokens → create an Editor token\n' +
        '   → Add SANITY_API_TOKEN=<token> to your .env.local file and restart the dev server.'
      );
      // Return 500 so the client knows saving failed
      return NextResponse.json(
        { success: false, error: 'Server configuration error. Lead could not be saved.' },
        { status: 500 }
      );
    }

    // Create a write client with the secret token (server-side only)
    const writeClient = client.withConfig({
      token: process.env.SANITY_API_TOKEN,
      useCdn: false,
    });

    const doc = {
      _type: 'lead',
      name: data.name.trim(),
      email: (data.email || '').trim(),
      phone: data.phone.trim(),
      project: data.project || 'General',
      source: data.source || 'Website Form',
      message: data.message || '',
      submittedAt: new Date().toISOString(),
    };

    const result = await writeClient.create(doc);
    console.log(`✅ Lead saved to Sanity: ${result._id} — ${data.name} (${data.phone}) — ${data.source}`);
    return NextResponse.json({ success: true, id: result._id }, { status: 200 });
  } catch (error) {
    console.error('Error creating lead in Sanity:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
