'use server';

import { z } from 'zod';
import { db } from '@/lib/db';

/* ─────────────────────────────────────────────
   SCHEMA DE VALIDARE ZOD
   ───────────────────────────────────────────── */

const LeadFormSchema = z.object({
  firstName:   z.string().min(2, "Prenumele e prea scurt."),
  lastName:    z.string().min(2, "Numele e prea scurt."),
  phonePrefix: z.string().min(2),
  phone:       z.string().regex(/^\d{6,12}$/, "Numărul de telefon trebuie să conțină între 6 și 12 cifre."),
  zone:        z.string().min(2, "Zona este obligatorie."),
  service:     z.string().optional(),
  date:        z.string().min(1, "Data este obligatorie."),
  time:        z.string().min(1, "Intervalul orar este obligatoriu."),
  message:     z.string().max(2000, "Mesajul nu poate depăși 2000 de caractere.").optional(),
  gdpr:        z.boolean().refine((val) => val === true, "Consimțământul GDPR este obligatoriu."),
});

export type ActionResponse = {
  success: boolean;
  message: string;
};

/* ─────────────────────────────────────────────
   SERVER ACTION — submitLeadAction
   Inserează programarea în PostgreSQL (DigitalOcean).
   ───────────────────────────────────────────── */

export async function submitLeadAction(rawData: unknown): Promise<ActionResponse> {
  try {
    // 1. Validare Zod server-side
    const parsedData = LeadFormSchema.safeParse(rawData);

    if (!parsedData.success) {
      console.error("[Appointments] Zod Error:", parsedData.error.flatten());
      return { success: false, message: "Datele sunt invalide. Te rugăm să verifici formularul." };
    }

    const lead = parsedData.data;

    // 2. Construire timestamp ISO din câmpurile date + time (ex: "08:00 - 10:00" → "08:00")
    const timeStart = lead.time.split(' ')[0];
    const appointmentDateIso = new Date(`${lead.date}T${timeStart}:00`).toISOString();

    // 3. Insert în PostgreSQL via Pool (parameterizat — imun la SQL Injection)
    await db.query(
      `INSERT INTO appointments (
         guest_first_name,
         guest_last_name,
         guest_phone,
         guest_zone,
         service_requested,
         appointment_date,
         notes,
         status,
         gdpr_consent,
         created_at
       ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, NOW())`,
      [
        lead.firstName,
        lead.lastName,
        `${lead.phonePrefix} ${lead.phone}`,
        lead.zone,
        lead.service || 'Nu sunt sigur / Consult general',
        appointmentDateIso,
        lead.message ?? '',
        'LEAD',
        true,
      ]
    );

    return { success: true, message: "Solicitarea a fost trimisă cu succes!" };

  } catch (error) {
    console.error("[Appointments] DB Error:", error);
    return { success: false, message: "Serverul de rezervări nu răspunde temporar. Datele tale sunt păstrate, te rugăm să reîncerci." };
  }
}
