"use client";

import type { FormEvent } from "react";
import Link from "next/link";
import { useEffect, useState, useTransition } from "react";

import { BookingSummary } from "@/components/booking/booking-summary";
import { SlotPicker } from "@/components/booking/slot-picker";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { StatusCard } from "@/components/ui/status-card";
import { Textarea } from "@/components/ui/textarea";
import { appointmentSlots } from "@/data/bookings";
import { services } from "@/data/services";
import { stylists } from "@/data/stylists";
import {
  type AppointmentFormValues,
  appointmentSchema,
  normalizeAppointment
} from "@/lib/schemas/appointment";
import { createBooking, getStoredBookings } from "@/lib/services/appointments";
import type { BookingRecord } from "@/lib/types";
import { getTodayIsoDate, isDateTimeInPast } from "@/lib/utils";

type ErrorState = Partial<Record<keyof AppointmentFormValues | "form", string>>;

const initialValues: AppointmentFormValues = {
  fullName: "",
  phone: "",
  email: "",
  preference: "",
  serviceId: "",
  stylistId: "",
  date: getTodayIsoDate(),
  slot: "",
  notes: ""
};

export function BookingForm() {
  const [values, setValues] = useState<AppointmentFormValues>(initialValues);
  const [errors, setErrors] = useState<ErrorState>({});
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [step, setStep] = useState<"details" | "review" | "success">("details");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingRecord | null>(null);
  const [, startTransition] = useTransition();

  useEffect(() => {
    setBookings(getStoredBookings());
  }, []);

  const slotOptions = appointmentSlots.map((slot) => {
    const booked = bookings.some((booking) => booking.date === values.date && booking.slot === slot);
    const passed = values.date ? isDateTimeInPast(values.date, slot) : false;

    return {
      slot,
      disabled: booked || passed,
      reason: booked ? "Booked" : passed ? "Passed" : "Available"
    };
  });

  useEffect(() => {
    if (!values.slot) {
      return;
    }

    const selectedSlot = slotOptions.find((slotItem) => slotItem.slot === values.slot);

    if (selectedSlot?.disabled) {
      setValues((current) => ({ ...current, slot: "" }));
    }
  }, [slotOptions, values.slot]);

  function updateField<K extends keyof AppointmentFormValues>(field: K, value: AppointmentFormValues[K]) {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  }

  function collectErrors() {
    const validation = appointmentSchema.safeParse(values);

    if (!validation.success) {
      const nextErrors: ErrorState = {};

      for (const issue of validation.error.issues) {
        const field = issue.path[0] as keyof AppointmentFormValues;

        if (!nextErrors[field]) {
          nextErrors[field] = issue.message;
        }
      }

      setErrors(nextErrors);
      return null;
    }

    const selectedSlot = slotOptions.find((slotItem) => slotItem.slot === validation.data.slot);

    if (selectedSlot?.disabled) {
      setErrors({ slot: "This slot is no longer available. Choose another time." });
      return null;
    }

    setErrors({});
    return validation.data;
  }

  function handleReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validated = collectErrors();

    if (!validated) {
      return;
    }

    setStep("review");
  }

  async function handleConfirmBooking() {
    const validated = collectErrors();

    if (!validated) {
      setStep("details");
      return;
    }

    setIsSubmitting(true);

    try {
      const booking = await createBooking(normalizeAppointment(validated));
      setBookings(getStoredBookings());
      setConfirmedBooking(booking);
      startTransition(() => {
        setStep("success");
      });
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "We could not hold the slot right now. Please try again.";

      setErrors({ form: message });
      setStep("details");
    } finally {
      setIsSubmitting(false);
    }
  }

  function resetFlow() {
    setValues({ ...initialValues, date: getTodayIsoDate() });
    setErrors({});
    setStep("details");
    setConfirmedBooking(null);
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,0.85fr)]">
      <div className="rounded-[32px] border border-line/70 bg-white/90 p-6 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="eyebrow">Appointment Booking</p>
            <h2 className="mt-4 text-3xl font-semibold text-charcoal">Choose service, date, and slot</h2>
          </div>
          <div className="rounded-full border border-line/70 bg-background px-4 py-2 text-sm text-charcoal/68">
            Step {step === "details" ? "1 of 3" : step === "review" ? "2 of 3" : "3 of 3"}
          </div>
        </div>

        {step === "success" && confirmedBooking ? (
          <div className="mt-8 space-y-5">
            <StatusCard
              title="Appointment booked successfully"
              description="Your slot is confirmed in the mock booking system. This screen is ready to connect to real notifications, calendar sync, and payment steps."
            />
            <BookingSummary
              booking={confirmedBooking}
              title="Confirmed appointment"
              description="Keep this summary as the final confirmation state. In production, this block can be paired with SMS, WhatsApp, or email confirmations."
            />
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" onClick={resetFlow}>
                Book Another Appointment
              </Button>
              <a
                href="https://wa.me/919876543210?text=Hi%20Aura%20Salon,%20I%E2%80%99ve%20completed%20my%20booking%20and%20wanted%20to%20confirm%20the%20details."
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                Confirm on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <>
            <form className="mt-8 space-y-6" onSubmit={handleReview}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="full-name" className="label">
                    Full name
                  </label>
                  <Input
                    id="full-name"
                    placeholder="Enter your full name"
                    value={values.fullName}
                    onChange={(event) => updateField("fullName", event.target.value)}
                  />
                  {errors.fullName ? <p className="mt-2 text-sm text-danger">{errors.fullName}</p> : null}
                </div>
                <div>
                  <label htmlFor="phone" className="label">
                    Phone number
                  </label>
                  <Input
                    id="phone"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={(event) => updateField("phone", event.target.value)}
                  />
                  {errors.phone ? <p className="mt-2 text-sm text-danger">{errors.phone}</p> : null}
                </div>
                <div>
                  <label htmlFor="email" className="label">
                    Email <span className="text-charcoal/45">(optional)</span>
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={values.email}
                    onChange={(event) => updateField("email", event.target.value)}
                  />
                  {errors.email ? <p className="mt-2 text-sm text-danger">{errors.email}</p> : null}
                </div>
                <div>
                  <label htmlFor="preference" className="label">
                    Preference <span className="text-charcoal/45">(optional)</span>
                  </label>
                  <Select
                    id="preference"
                    value={values.preference}
                    onChange={(event) => updateField("preference", event.target.value)}
                  >
                    <option value="">No specific preference</option>
                    <option value="Women services">Women services</option>
                    <option value="Men services">Men services</option>
                    <option value="Any stylist or format">Any stylist or format</option>
                  </Select>
                </div>
                <div>
                  <label htmlFor="service" className="label">
                    Selected service
                  </label>
                  <Select
                    id="service"
                    value={values.serviceId}
                    onChange={(event) => updateField("serviceId", event.target.value)}
                  >
                    <option value="">Choose a service</option>
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.name} · {service.category}
                      </option>
                    ))}
                  </Select>
                  {errors.serviceId ? <p className="mt-2 text-sm text-danger">{errors.serviceId}</p> : null}
                </div>
                <div>
                  <label htmlFor="stylist" className="label">
                    Preferred stylist <span className="text-charcoal/45">(optional)</span>
                  </label>
                  <Select
                    id="stylist"
                    value={values.stylistId}
                    onChange={(event) => updateField("stylistId", event.target.value)}
                  >
                    <option value="">No stylist preference</option>
                    {stylists.map((stylist) => (
                      <option key={stylist.id} value={stylist.id}>
                        {stylist.name} · {stylist.title}
                      </option>
                    ))}
                  </Select>
                </div>
                <div>
                  <label htmlFor="date" className="label">
                    Date
                  </label>
                  <Input
                    id="date"
                    type="date"
                    min={getTodayIsoDate()}
                    value={values.date}
                    onChange={(event) => updateField("date", event.target.value)}
                  />
                  {errors.date ? <p className="mt-2 text-sm text-danger">{errors.date}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label className="label">Available slots</label>
                  <SlotPicker
                    slots={slotOptions}
                    selectedSlot={values.slot}
                    onSelect={(slot) => updateField("slot", slot)}
                  />
                  {errors.slot ? <p className="mt-2 text-sm text-danger">{errors.slot}</p> : null}
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="label">
                    Notes or special request <span className="text-charcoal/45">(optional)</span>
                  </label>
                  <Textarea
                    id="notes"
                    placeholder="Preferred look, event details, allergy notes, or styling concerns."
                    value={values.notes}
                    onChange={(event) => updateField("notes", event.target.value)}
                  />
                  {errors.notes ? <p className="mt-2 text-sm text-danger">{errors.notes}</p> : null}
                </div>
              </div>

              {errors.form ? (
                <StatusCard
                  tone="error"
                  title="Booking could not be completed"
                  description={errors.form}
                />
              ) : null}

              {step === "details" ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button type="submit" size="lg">
                    Review Appointment
                  </Button>
                  <Link
                    href="/services"
                    className={buttonVariants({ variant: "secondary", size: "lg" })}
                  >
                    Browse Services
                  </Link>
                </div>
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button
                    type="button"
                    size="lg"
                    onClick={handleConfirmBooking}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Confirming..." : "Confirm Booking"}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    size="lg"
                    onClick={() => setStep("details")}
                    disabled={isSubmitting}
                  >
                    Edit Details
                  </Button>
                </div>
              )}
            </form>
          </>
        )}
      </div>

      <div className="space-y-6">
        <BookingSummary
          booking={confirmedBooking ?? values}
          title={step === "review" ? "Review before final submit" : "Appointment summary"}
          description={
            step === "review"
              ? "Double-check the service, stylist preference, date, and time before confirming the booking."
              : "A live summary keeps the booking flow easy to scan on mobile and desktop."
          }
        />
        <div className="rounded-[28px] border border-line/70 bg-white/88 p-6 shadow-soft">
          <h3 className="text-2xl font-semibold text-charcoal">Implementation notes</h3>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-charcoal/72">
            <li>Past dates and times are blocked automatically.</li>
            <li>Seed bookings plus local storage bookings drive slot availability.</li>
            <li>Schema validation, loading state, review step, and success state are already wired.</li>
            <li>This component is ready to swap to a real API, admin system, payment step, or notifications.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
