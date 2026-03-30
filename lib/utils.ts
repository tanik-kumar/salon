import type { BookingRecord } from "@/lib/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);
}

export function formatDuration(minutes: number) {
  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remaining = minutes % 60;

  if (!remaining) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remaining} min`;
}

export function formatAppointmentDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(new Date(`${date}T00:00:00`));
}

export function toIsoDate(date: Date) {
  return new Intl.DateTimeFormat("en-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(date);
}

export function addDays(days: number) {
  const date = new Date();
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() + days);
  return date;
}

export function getTodayIsoDate() {
  return toIsoDate(new Date());
}

export function parseSlot(slot: string) {
  const [time, meridiem] = slot.split(" ");
  const [rawHours, rawMinutes] = time.split(":").map(Number);
  const hours = meridiem === "PM" && rawHours !== 12 ? rawHours + 12 : meridiem === "AM" && rawHours === 12 ? 0 : rawHours;

  return {
    hours,
    minutes: rawMinutes
  };
}

export function toDateTime(date: string, slot: string) {
  const { hours, minutes } = parseSlot(slot);
  const dateTime = new Date(`${date}T00:00:00`);
  dateTime.setHours(hours, minutes, 0, 0);
  return dateTime;
}

export function isDateInPast(date: string) {
  const selectedDate = new Date(`${date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return selectedDate < today;
}

export function isDateTimeInPast(date: string, slot: string) {
  return toDateTime(date, slot).getTime() < Date.now();
}

export function getBookingSummary(booking: BookingRecord) {
  return `${booking.fullName} - ${formatAppointmentDate(booking.date)} at ${booking.slot}`;
}
