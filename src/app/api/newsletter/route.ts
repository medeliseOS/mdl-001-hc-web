import { NextResponse } from 'next/server';
import { emailServiceUnavailable, getResendClient } from '@/lib/resend';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { email } = data;

    // Validate required fields
    if (!email) {
      return NextResponse.json(
        { error: 'Email is required' },
        { status: 400 }
      );
    }

    const resend = getResendClient();
    if (!resend) {
      return emailServiceUnavailable('api/newsletter');
    }

    // 1. Send internal notification (optional, or add to a DB/Resend Audience later)
    await resend.emails.send({
      from: 'Medelise Website <onboarding@resend.dev>', // Change to verified domain
      to: 'office@medelise.com', // Internal inbox
      subject: `New Newsletter Subscriber: ${email}`,
      html: `
        <h2>Nou Abonat la Newsletter</h2>
        <p><strong>Email:</strong> ${email}</p>
        <p>Acest utilizator s-a abonat din secțiunea Newsletter a paginii principale.</p>
      `,
    });

    // 2. Send Welcome email to the subscriber
    const welcomeEmail = await resend.emails.send({
      from: 'Medelise <onboarding@resend.dev>', // Change to verified domain
      to: email,
      subject: 'Bine ai venit în comunitatea Medelise!',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1A275A;">
          <h2 style="color: #1A275A;">Bine ai venit!</h2>
          <p>Îți mulțumim că te-ai alăturat comunității Medelise.</p>
          <p>De acum vei fi primul care primește noutăți despre serviciile noastre, oferte exclusive de sănătate și sfaturi medicale de top.</p>
          <br/>
          <p>O zi excelentă,<br/><strong>Echipa Medelise</strong></p>
        </div>
      `,
    });

    if (welcomeEmail.error) {
       console.error("Resend API Internal Error:", welcomeEmail.error);
       return NextResponse.json({ error: welcomeEmail.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Newsletter Form Error:', error);
    return NextResponse.json(
      { error: 'Failed to subscribe' },
      { status: 500 }
    );
  }
}
