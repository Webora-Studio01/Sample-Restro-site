import { Resend } from "resend";

export async function sendReservationStatusEmail(params: {
  to: string;
  name: string;
  date: string;
  time: string;
  guests: number;
  referenceId: string;
  available: boolean;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM_EMAIL || "La Regina <onboarding@resend.dev>";

  const subject = params.available
    ? `La Regina — Table Confirmed (${params.referenceId})`
    : `La Regina — Table Unavailable for ${params.date} at ${params.time}`;

  const html = params.available
    ? `
      <div style="font-family: Georgia, serif; color: #070E1D; padding: 24px;">
        <h2 style="color: #0B162C;">Benvenuto, ${params.name}!</h2>
        <p>Your table reservation at <strong>La Regina Italian Restaurant</strong> is <strong>confirmed</strong>.</p>
        <ul>
          <li><strong>Reference:</strong> ${params.referenceId}</li>
          <li><strong>Date:</strong> ${params.date}</li>
          <li><strong>Time:</strong> ${params.time}</li>
          <li><strong>Guests:</strong> ${params.guests}</li>
        </ul>
        <p>We look forward to welcoming you.</p>
      </div>
    `
    : `
      <div style="font-family: Georgia, serif; color: #070E1D; padding: 24px;">
        <h2 style="color: #0B162C;">La Regina — Availability Update</h2>
        <p>Dear ${params.name},</p>
        <p>Unfortunately, we do not have enough seats available for <strong>${params.guests} guests</strong> on <strong>${params.date}</strong> at <strong>${params.time}</strong>.</p>
        <p>Please select another time slot or date on our reservations page.</p>
      </div>
    `;

  try {
    await resend.emails.send({
      from,
      to: params.to,
      subject,
      html,
    });
    return { sent: true };
  } catch (err) {
    return { sent: false, reason: String(err) };
  }
}

export async function sendAdminNotificationEmail(params: {
  type: "table" | "event";
  referenceId: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  timeOrEventType: string;
  details?: string;
}) {
  const apiKey = process.env.RESEND_API_KEY;
  const adminEmail = process.env.ADMIN_EMAIL;
  if (!apiKey || !adminEmail) return;

  const resend = new Resend(apiKey);
  const from =
    process.env.RESEND_FROM_EMAIL || "La Regina <onboarding@resend.dev>";

  const subject =
    params.type === "table"
      ? `New Table Booking (${params.referenceId}) — ${params.name}`
      : `New Hall/Event Inquiry (${params.referenceId}) — ${params.name}`;

  const html = `
    <div style="font-family: Georgia, serif; color: #070E1D; padding: 20px;">
      <h2>${subject}</h2>
      <ul>
        <li><strong>Name:</strong> ${params.name}</li>
        <li><strong>Email:</strong> ${params.email}</li>
        <li><strong>Phone:</strong> ${params.phone}</li>
        <li><strong>Guests:</strong> ${params.guests}</li>
        <li><strong>Date:</strong> ${params.date}</li>
        <li><strong>${params.type === "table" ? "Time" : "Event Type"}:</strong> ${params.timeOrEventType}</li>
        ${params.details ? `<li><strong>Details:</strong> ${params.details}</li>` : ""}
      </ul>
    </div>
  `;

  try {
    await resend.emails.send({ from, to: adminEmail, subject, html });
  } catch {
    // ignore
  }
}
