import Database from "better-sqlite3";
import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, "laregina.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_id TEXT UNIQUE NOT NULL,
    user_token TEXT NOT NULL,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    guests INTEGER NOT NULL,
    date TEXT NOT NULL,
    time TEXT NOT NULL,
    special_requests TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'confirmed',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS event_inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_id TEXT UNIQUE NOT NULL,
    user_token TEXT NOT NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    event_type TEXT NOT NULL,
    preferred_date TEXT NOT NULL,
    guests INTEGER NOT NULL,
    venue_requirements TEXT DEFAULT '',
    additional_details TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'received',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export const MAX_SEATS_PER_SLOT = 40;

export function getBookedGuestsForSlot(date: string, time: string): number {
  const row = db
    .prepare(
      `SELECT COALESCE(SUM(guests), 0) AS total FROM reservations WHERE date = ? AND time = ? AND status = 'confirmed'`
    )
    .get(date, time) as { total: number };
  return row.total;
}

export function createReservation(input: {
  referenceId: string;
  userToken: string;
  name: string;
  email: string;
  phone: string;
  guests: number;
  date: string;
  time: string;
  specialRequests: string;
  status: "confirmed" | "unavailable";
}) {
  const stmt = db.prepare(`
    INSERT INTO reservations (reference_id, user_token, name, email, phone, guests, date, time, special_requests, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    input.referenceId,
    input.userToken,
    input.name,
    input.email,
    input.phone,
    input.guests,
    input.date,
    input.time,
    input.specialRequests,
    input.status
  );
}

export function hasDuplicateReservation(
  email: string,
  date: string,
  time: string
): boolean {
  const row = db
    .prepare(
      `SELECT 1 FROM reservations WHERE LOWER(email) = LOWER(?) AND date = ? AND time = ? AND status = 'confirmed' LIMIT 1`
    )
    .get(email, date, time);
  return Boolean(row);
}

export const bookTableAtomic = db.transaction(
  (input: {
    referenceId: string;
    userToken: string;
    name: string;
    email: string;
    phone: string;
    guests: number;
    date: string;
    time: string;
    specialRequests: string;
  }): { ok: true } | { ok: false; reason: "duplicate" | "full" } => {
    if (hasDuplicateReservation(input.email, input.date, input.time)) {
      return { ok: false, reason: "duplicate" };
    }
    const booked = getBookedGuestsForSlot(input.date, input.time);
    if (booked + input.guests > MAX_SEATS_PER_SLOT) {
      return { ok: false, reason: "full" };
    }
    createReservation({ ...input, status: "confirmed" });
    return { ok: true };
  }
);

export function updateReservationStatus(
  id: number,
  status: "confirmed" | "cancelled"
) {
  db.prepare(`UPDATE reservations SET status = ? WHERE id = ?`).run(status, id);
}

export function deleteReservation(id: number) {
  db.prepare(`DELETE FROM reservations WHERE id = ?`).run(id);
}

export function getReservationsByUserToken(userToken: string) {
  return db
    .prepare(
      `SELECT reference_id, name, guests, date, time, status, created_at FROM reservations WHERE user_token = ? ORDER BY created_at DESC`
    )
    .all(userToken);
}

export function getAllReservations() {
  return db
    .prepare(
      `SELECT id, reference_id, name, email, phone, guests, date, time, special_requests, status, created_at FROM reservations ORDER BY created_at DESC`
    )
    .all();
}

export function getAllEventInquiries() {
  return db
    .prepare(
      `SELECT id, reference_id, full_name, email, phone, event_type, preferred_date, guests, venue_requirements, additional_details, status, created_at FROM event_inquiries ORDER BY created_at DESC`
    )
    .all();
}

export function createEventInquiry(input: {
  referenceId: string;
  userToken: string;
  fullName: string;
  email: string;
  phone: string;
  eventType: string;
  preferredDate: string;
  guests: number;
  venueRequirements: string;
  additionalDetails: string;
}) {
  const stmt = db.prepare(`
    INSERT INTO event_inquiries (reference_id, user_token, full_name, email, phone, event_type, preferred_date, guests, venue_requirements, additional_details)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(
    input.referenceId,
    input.userToken,
    input.fullName,
    input.email,
    input.phone,
    input.eventType,
    input.preferredDate,
    input.guests,
    input.venueRequirements,
    input.additionalDetails
  );
}
