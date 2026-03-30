"use client";

import type { FormEvent } from "react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StatusCard } from "@/components/ui/status-card";
import { Textarea } from "@/components/ui/textarea";

type InquiryValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialInquiry: InquiryValues = {
  name: "",
  email: "",
  phone: "",
  message: ""
};

export function ContactForm() {
  const [values, setValues] = useState(initialInquiry);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("idle");

    if (!values.name.trim() || !values.email.trim() || !values.message.trim()) {
      setStatus("error");
      return;
    }

    setIsSubmitting(true);

    try {
      await new Promise((resolve) => {
        window.setTimeout(resolve, 900);
      });

      setStatus("success");
      setValues(initialInquiry);
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-[30px] border border-line/70 bg-white/88 p-6 shadow-soft">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label">
            Full name
          </label>
          <Input
            id="contact-name"
            placeholder="Your name"
            value={values.name}
            onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="label">
            Email
          </label>
          <Input
            id="contact-email"
            type="email"
            placeholder="your@email.com"
            value={values.email}
            onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          />
        </div>
        <div>
          <label htmlFor="contact-phone" className="label">
            Phone
          </label>
          <Input
            id="contact-phone"
            placeholder="+91"
            value={values.phone}
            onChange={(event) => setValues((current) => ({ ...current, phone: event.target.value }))}
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="label">
            Message
          </label>
          <Textarea
            id="contact-message"
            placeholder="Tell us the service or appointment help you need."
            value={values.message}
            onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
          />
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-6 text-charcoal/62">
          This is a mock inquiry flow. The component is structured for later CRM, email, or WhatsApp backend integration.
        </p>
        <Button type="submit" size="lg" disabled={isSubmitting}>
          {isSubmitting ? "Sending..." : "Send Inquiry"}
        </Button>
      </div>

      {status === "success" ? (
        <div className="mt-5">
          <StatusCard
            title="Inquiry sent"
            description="A team member would typically follow up by phone, email, or WhatsApp from here."
          />
        </div>
      ) : null}

      {status === "error" ? (
        <div className="mt-5">
          <StatusCard
            tone="error"
            title="Please complete the required fields"
            description="Name, email, and message are required before the inquiry can be sent."
          />
        </div>
      ) : null}
    </form>
  );
}
