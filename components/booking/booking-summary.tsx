import { CalendarIcon, ClockIcon, MailIcon, PhoneIcon, ScissorsIcon, UsersIcon } from "@/components/ui/icons";
import { services } from "@/data/services";
import { stylists } from "@/data/stylists";
import type { BookingRecord } from "@/lib/types";
import { formatAppointmentDate } from "@/lib/utils";

type BookingSummaryProps = {
  booking: {
    fullName: string;
    phone: string;
    email?: string;
    serviceId: string;
    stylistId?: string;
    date: string;
    slot: string;
    preference?: string;
    notes?: string;
  };
  title: string;
  description: string;
};

export function BookingSummary({ booking, title, description }: BookingSummaryProps) {
  const service = services.find((item) => item.id === booking.serviceId);
  const stylist = stylists.find((item) => item.id === booking.stylistId);

  return (
    <div className="rounded-[28px] border border-line/70 bg-charcoal p-6 text-white shadow-card">
      <h2 className="text-2xl font-semibold">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-white/68">{description}</p>

      <div className="mt-6 grid gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
          <div className="flex items-center gap-3 text-sm font-medium">
            <UsersIcon className="h-4 w-4 text-gold" />
            {booking.fullName}
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
          <div className="flex items-center gap-3 text-sm font-medium">
            <ScissorsIcon className="h-4 w-4 text-gold" />
            {service?.name ?? "Selected service"}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <div className="flex items-center gap-3 text-sm font-medium">
              <CalendarIcon className="h-4 w-4 text-gold" />
              {booking.date ? formatAppointmentDate(booking.date) : "Choose a date"}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <div className="flex items-center gap-3 text-sm font-medium">
              <ClockIcon className="h-4 w-4 text-gold" />
              {booking.slot || "Choose a slot"}
            </div>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <div className="flex items-center gap-3 text-sm font-medium">
              <PhoneIcon className="h-4 w-4 text-gold" />
              {booking.phone}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3">
            <div className="flex items-center gap-3 text-sm font-medium">
              <MailIcon className="h-4 w-4 text-gold" />
              {booking.email || "No email provided"}
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-3 border-t border-white/10 pt-5 text-sm text-white/70">
        <p>Preference: {booking.preference || "No specific preference"}</p>
        <p>Stylist: {stylist?.name ?? "No stylist selected"}</p>
        <p>Notes: {booking.notes || "No additional notes"}</p>
      </div>
    </div>
  );
}

export type ConfirmedBooking = BookingRecord;
