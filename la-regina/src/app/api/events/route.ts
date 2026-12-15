import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { createEventInquiry } from "@/lib/db";
import { sendAdminNotificationEmail } from "@/lib/email";

const COOKIE_NAME = "la_regina_session";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      fullName,
      email,
      phone,
      eventType,
      preferredDate,
      guests,
      venueRequirements,
      additionalDetails,
    } = body;

    if (!fullName || !email || !phone || !eventType || !preferredDate || !guests) {
      return NextResponse.json(
        { error: "Please complete all required event inquiry fields." },
        { status: 400 }
      );
    }

    let userToken = req.cookies.get(COOKIE_NAME)?.value;
    const isNewCookie = !userToken;
    if (!userToken) {
      userToken = crypto.randomUUID();
    }

    const referenceId = `LRE-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;

    createEventInquiry({
      referenceId,
      userToken,
      fullName,
      email,
      phone,
      eventType,
      preferredDate,
      guests: Number(guests) || 1,
      venueRequirements: venueRequirements || "",
      additionalDetails: additionalDetails || "",
    });

    await sendAdminNotificationEmail({
      type: "event",
      referenceId,
      name: fullName,
      email,
      phone,
      guests: Number(guests) || 1,
      date: preferredDate,
      timeOrEventType: eventType,
      details: [venueRequirements, additionalDetails].filter(Boolean).join(" | "),
    });

    const res = NextResponse.json({
      success: true,
      referenceId,
      status: "inquiry_received",
      message:
        "Thank you. Your wedding & private event inquiry has been saved for our events team.",
    });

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
      { error: "Unable to process event inquiry." },
      { status: 500 }
    );
  }
}
