import { NextResponse } from 'next/server';
import { emailServiceUnavailable, getResendClient } from '@/lib/resend';

export const dynamic = 'force-dynamic';

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    
    // Extract the CV file
    const cvFile = formData.get('cv') as File | null;
    
    // Extract positioning
    const pozitie = formData.get('pozitie') as string || 'Aplicație Generală';
    const nume = formData.get('nume') as string || '';
    const prenume = formData.get('prenume') as string || '';
    const email = formData.get('email') as string || '';

    if (!cvFile || !email || !nume) {
      return NextResponse.json(
        { error: 'Nume, email și CV sunt obligatorii' },
        { status: 400 }
      );
    }

    const resend = getResendClient();
    if (!resend) {
      return emailServiceUnavailable('api/careers');
    }

    const fullName = `${nume} ${prenume}`.trim();

    // Dynamically build an HTML list of all form fields (excluding cv)
    let detailsHtml = '<ul>';
    for (const [key, value] of formData.entries()) {
      if (key !== 'cv' && typeof value === 'string') {
        detailsHtml += `<li><strong>${key}:</strong> ${value}</li>`;
      }
    }
    detailsHtml += '</ul>';

    // Convert File into a Buffer for Resend attachment
    const arrayBuffer = await cvFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 1. Send internal application notification
    const internalEmail = await resend.emails.send({
      from: 'Medelise Careers <onboarding@resend.dev>', // Change to a verified domain
      to: 'hr@medelise.com', // Internal HR inbox
      subject: `Aplicație Nouă: ${pozitie} - ${fullName}`,
      html: `
        <h2>Aplicație Nouă primită pe website</h2>
        <p><strong>Candidat:</strong> ${fullName}</p>
        <p><strong>Poziție:</strong> ${pozitie}</p>
        <p><strong>Email:</strong> ${email}</p>
        <hr />
        <h3>Toate detaliile aplicației:</h3>
        ${detailsHtml}
      `,
      attachments: [
        {
          filename: cvFile.name || 'cv_candidat',
          content: buffer,
        },
      ],
    });

    // 2. Send auto-reply to the candidate
    await resend.emails.send({
      from: 'Medelise <onboarding@resend.dev>', // Change to verified domain
      to: email,
      subject: `Am primit aplicația ta pentru ${pozitie} - Medelise`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; color: #1A275A;">
          <h2 style="color: #1A275A;">Salut ${prenume || nume},</h2>
          <p>Îți mulțumim pentru interesul de a te alătura echipei Medelise!</p>
          <p>Îți confirmăm că am primit cu succes aplicația și CV-ul tău pentru poziția de <strong>${pozitie}</strong>.</p>
          <p>Echipa noastră de HR va analiza cu atenție profilul tău, iar dacă experiența ta se aliniază cu nevoile noastre actuale, te vom contacta în cel mai scurt timp pentru a programa o discuție inițială.</p>
          <br/>
          <p>Mult succes în continuare,<br/><strong>Echipa Medelise</strong></p>
        </div>
      `,
    });

    if (internalEmail.error) {
       console.error("Resend API Internal Error:", internalEmail.error);
       return NextResponse.json({ error: internalEmail.error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    console.error('Careers Form Error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
