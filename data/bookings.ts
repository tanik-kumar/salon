import { addDays, toIsoDate } from "@/lib/utils";
import type { BookingRecord } from "@/lib/types";

export const appointmentSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM"
];

export function getSeedBookings(): BookingRecord[] {
  return [
    {
      id: "seed-1",
      fullName: "Rohan Malhotra",
      phone: "+91 99999 11111",
      serviceId: "signature-haircut",
      stylistId: "arjun",
      date: toIsoDate(addDays(0)),
      slot: "11:00 AM",
      createdAt: new Date().toISOString()
    },
    {
      id: "seed-2",
      fullName: "Ira Sood",
      phone: "+91 99999 22222",
      serviceId: "repair-hair-spa",
      stylistId: "meher",
      date: toIsoDate(addDays(0)),
      slot: "3:00 PM",
      createdAt: new Date().toISOString()
    },
    {
      id: "seed-3",
      fullName: "Dev Arora",
      phone: "+91 99999 33333",
      serviceId: "creative-color",
      stylistId: "kabir",
      date: toIsoDate(addDays(1)),
      slot: "12:00 PM",
      createdAt: new Date().toISOString()
    }
  ];
}
