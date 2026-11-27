import { NextResponse } from 'next/server';
import { client } from '@/sanity/client';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, subject, message, project } = body;

    // Strict Validation
    if (!name || !phone) {
      return NextResponse.json({ error: 'Name and phone are required' }, { status: 400 });
    }

    // Payload Length Limits
    if (name.length > 100 || (email && email.length > 100) || (message && message.length > 2000)) {
      return NextResponse.json({ error: 'Payload exceeds maximum length' }, { status: 400 });
    }

    // Save lead to Sanity
    if (process.env.SANITY_API_TOKEN) {
      try {
        const writeClient = client.withConfig({
          token: process.env.SANITY_API_TOKEN,
          useCdn: false,
        });

        const doc = {
          _type: 'lead',
          name: name.trim(),
          email: (email || '').trim(),
          phone: phone.trim(),
          project: project || subject || 'General',
          source: 'Contact Form',
          message: message || '',
          submittedAt: new Date().toISOString(),
        };

        const result = await writeClient.create(doc);
        console.log(`✅ Contact lead saved: ${result._id} — ${name} (${phone})`);
      } catch (sanityErr) {
        console.error('⚠️ Sanity save failed (contact form):', sanityErr.message);
        // Don't fail the whole request — still return success to user
      }
    } else {
      console.error('⛔ SANITY_API_TOKEN missing — contact form lead NOT saved to Sanity!');
    }

    return NextResponse.json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error('Error processing contact form:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
