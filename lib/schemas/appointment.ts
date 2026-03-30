import { z } from "zod";

import { isDateInPast, isDateTimeInPast } from "@/lib/utils";

export const appointmentSchema = z
  .object({
    fullName: z.string().trim().min(2, "Enter your full name."),
    phone: z
      .string()
      .trim()
      .min(8, "Enter a valid phone number.")
      .max(20, "Phone number looks too long.")
      .regex(/^[0-9+()\-\s]+$/, "Use only numbers and phone characters."),
    email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address.")]),
    preference: z.string().optional(),
    serviceId: z.string().trim().min(1, "Select a service."),
    stylistId: z.string().optional(),
    date: z.string().trim().min(1, "Select an appointment date."),
    slot: z.string().trim().min(1, "Choose an available slot."),
    notes: z
      .union([z.literal(""), z.string().trim().max(280, "Keep notes under 280 characters.")])
      .optional()
  })
  .superRefine((value, ctx) => {
    if (value.date && isDateInPast(value.date)) {
      ctx.addIssue({
        code: "custom",
        path: ["date"],
        message: "Choose today or a future date."
      });
    }

    if (value.date && value.slot && isDateTimeInPast(value.date, value.slot)) {
      ctx.addIssue({
        code: "custom",
        path: ["slot"],
        message: "This slot has already passed. Select another time."
      });
    }
  });

export type AppointmentFormValues = z.input<typeof appointmentSchema>;

export function normalizeAppointment(values: AppointmentFormValues) {
  return {
    fullName: values.fullName.trim(),
    phone: values.phone.trim(),
    email: values.email?.trim() || undefined,
    preference: values.preference?.trim() || undefined,
    serviceId: values.serviceId,
    stylistId: values.stylistId?.trim() || undefined,
    date: values.date,
    slot: values.slot,
    notes: values.notes?.trim() || undefined
  };
}
