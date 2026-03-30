"use client";

import { getSeedBookings } from "@/data/bookings";
import type { BookingInput, BookingRecord } from "@/lib/types";

const STORAGE_KEY = "aura-unisex-salon-bookings";

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `booking-${Date.now()}`;
}

export function getStoredBookings(): BookingRecord[] {
  if (typeof window === "undefined") {
    return getSeedBookings();
  }

  const raw = window.localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return getSeedBookings();
  }

  try {
    const parsed = JSON.parse(raw) as BookingRecord[];
    return [...getSeedBookings(), ...parsed];
  } catch {
    return getSeedBookings();
  }
}

function writeStoredBookings(bookings: BookingRecord[]) {
  if (typeof window === "undefined") {
    return;
  }

  const customBookings = bookings.filter((booking) => !booking.id.startsWith("seed-"));
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(customBookings));
}

export function getUnavailableSlots(date: string) {
  return getStoredBookings()
    .filter((booking) => booking.date === date)
    .map((booking) => booking.slot);
}

export async function createBooking(payload: BookingInput) {
  await new Promise((resolve) => {
    window.setTimeout(resolve, 1200);
  });

  const allBookings = getStoredBookings();
  const slotTaken = allBookings.some(
    (booking) => booking.date === payload.date && booking.slot === payload.slot
  );

  if (slotTaken) {
    throw new Error("That slot has just been taken. Please choose another time.");
  }

  const booking: BookingRecord = {
    ...payload,
    id: createId(),
    createdAt: new Date().toISOString()
  };

  writeStoredBookings([...allBookings, booking]);

  return booking;
}
