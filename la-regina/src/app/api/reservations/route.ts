import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import {
  bookTableAtomic,
  getReservationsByUserToken,
} from "@/lib/db";
import {
  sendReservationStatusEmail,
  sendAdminNotificationEmail,
} from "@/lib/email";

const COOKIE_NAME = "la_regina_session";

export async function GET(req: NextRequest) {
  const userToken = req.cookies.get(COOKIE_NAME)?.value;
  if (!userToken) {
    return NextResponse.json({ reservations: [] });
  }
  const reservations = getReservationsByUserToken(userToken);
  return NextResponse.json({ reservations });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, guests, date, time, specialRequests } = body;

    if (!name || !email || !phone || !guests || !date || !time) {
      return NextResponse.json(
        { error: "Please complete all required reservation fields." },
        { status: 400 }
      );
    }

    const guestCount = Number(guests);
    if (!Number.isFinite(guestCount) || guestCount < 1) {
      return NextResponse.json(
        { error: "Invalid number of guests." },
        { status: 400 }
      );
    }

    let userToken = req.cookies.get(COOKIE_NAME)?.value;
    const isNewCookie = !userToken;
    if (!userToken) {
      userToken = crypto.randomUUID();
    }

    const referenceId = `LR-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    const result = bookTableAtomic({
      referenceId,
      userToken,
      name,
      email,
      phone,
      guests: guestCount,
      date,
      time,
      specialRequests: specialRequests || "",
    });

    if (!result.ok && result.reason === "duplicate") {
      return NextResponse.json(
        {
          success: false,
          error: `A confirmed reservation for ${email} on ${date} at ${time} already exists.`,
        },
        { status: 409 }
      );
    }

    const available = result.ok;

    const emailResult = await sendReservationStatusEmail({
      to: email,
      name,
      date,
      time,
      guests: guestCount,
      referenceId,
      available,
    });

    if (available) {
      await sendAdminNotificationEmail({
        type: "table",
        referenceId,
        name,
        email,
        phone,
        guests: guestCount,
        date,
        timeOrEventType: time,
        details: specialRequests || "",
      });
    }

    const res = NextResponse.json(
      available
        ? {
            success: true,
            available: true,
            referenceId,
            emailSent: emailResult.sent,
            message: `Your table for ${guestCount} on ${date} at ${time} is confirmed!`,
          }
        : {
            success: false,
            available: false,
            referenceId,
            emailSent: emailResult.sent,
            error: `Sorry, ${date} at ${time} is fully booked. Please choose another time.`,
          },
      { status: available ? 200 : 409 }
    );

    if (isNewCookie) {
      res.cookies.set(COOKIE_NAME, userToken, {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 24 * 30,
      });
    }

    return res;
  } catch {
    return NextResponse.json(
      { error: "Unable to process reservation." },
      { status: 500 }
    );
  }
}
