import { NextResponse } from 'next/server';
import { emailServiceUnavailable, getResendClient } from '@/lib/resend';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { nume, prenume, email, mesaj } = data;

    // Validate required fields
    if (!nume || !prenume || !email || !mesaj) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const resend = getResendClient();
    if (!resend) {
      return emailServiceUnavailable('api/contact');
    }

    const fullName = `${nume} ${prenume}`;

    // 1. Send internal notification to Medelise
    const internalEmail = await resend.emails.send({
      from: 'Medelise Website <onboarding@resend.dev>', // Change to a verified domain later, e.g., no-reply@medelise.com
      to: 'office@medelise.com', // Internal inbox
      subject: `New Contact Request from ${fullName}`,
      html: `
        <h2>Mesaj nou din formularul de contact - Medelise</h2>
        <p><strong>Nume:</strong> ${fullName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <h3>Mesaj:</h3>
        <p>${mesaj.replace(/\n/g, '<br>')}</p>
      `,
    });

    // 2. Send auto-reply to the user
    await resend.emails.send({
      from: 'Medelise <onboarding@resend.dev>', // Change to verified domain later
      to: email,
      subject: 'Am primit mesajul tău - Medelise',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1A275A;">
          <h2 style="color: #1A275A;">Bună ${nume},</h2>
          <p>Îți mulțumim că ne-ai contactat! Am primit mesajul tău și unul dintre specialiștii noștri va reveni cu un răspuns în cel mai scurt timp (de obicei în maxim 24 de ore lucrătoare).</p>
          <p>Între timp, ne poți apela oricând la numărul de telefon afișat pe site dacă situația necesită atenție urgentă.</p>
          <br/>
          <p>O zi excelentă,<br/><strong>Echipa Medelise</strong></p>
        </div>
      `,
    });

    if (internalEmail.error) {
       console.error("Resend API Internal Error:", internalEmail.error);
       return NextResponse.json({ error: internalEmail.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Contact Form Error:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
