import { NextRequest, NextResponse } from "next/server";
import {
  getAllReservations,
  getAllEventInquiries,
  updateReservationStatus,
  deleteReservation,
} from "@/lib/db";

function isAuthorized(password: string | undefined) {
  const adminPassword = process.env.ADMIN_PASSWORD || "laregina-admin";
  return password === adminPassword;
}

export async function POST(req: NextRequest) {
  try {
    const { password } = await req.json();
    if (!isAuthorized(password)) {
      return NextResponse.json({ error: "Invalid password" }, { status: 401 });
    }

    const reservations = getAllReservations();
    const events = getAllEventInquiries();

    return NextResponse.json({ reservations, events });
  } catch {
    return NextResponse.json(
      { error: "Unable to load admin data" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { password, id, status } = await req.json();
    if (!isAuthorized(password)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!id || (status !== "confirmed" && status !== "cancelled")) {
      return NextResponse.json({ error: "Invalid parameters" }, { status: 400 });
    }
    updateReservationStatus(Number(id), status);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to update reservation" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { password, id } = await req.json();
    if (!isAuthorized(password)) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    deleteReservation(Number(id));
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Unable to delete reservation" },
      { status: 500 }
    );
  }
}
