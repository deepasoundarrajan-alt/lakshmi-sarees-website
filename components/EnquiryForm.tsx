
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase/client";

export default function EnquiryForm() {
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    const { error } = await supabase
      .from("contact_enquiries")
      .insert({
        name,
        phone: phone || null,
        email: email || null,
        message,
      });

    setSubmitting(false);

    if (error) {
      console.error("Enquiry submission error:", error);
      setStatus("Sorry, your enquiry could not be submitted. Please try again or contact us directly.");
      return;
    }

    form.reset();
    setStatus("Thank you! Your enquiry has been submitted successfully.");
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
      <div>
        <label className="font-bold" htmlFor="name">Full Name</label>
        <input
          className="mt-1 block h-12 w-full rounded-[5px] border border-border bg-background px-3"
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
        />
      </div>

      <div>
        <label className="font-bold" htmlFor="phone">Phone Number</label>
        <input
          className="mt-1 block h-12 w-full rounded-[5px] border border-border bg-background px-3"
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
        />
      </div>

      <div>
        <label className="font-bold" htmlFor="email">Email Address</label>
        <input
          className="mt-1 block h-12 w-full rounded-[5px] border border-border bg-background px-3"
          id="email"
          name="email"
          type="email"
          autoComplete="email"
        />
      </div>

      <div>
        <label className="font-bold" htmlFor="message">Your Message</label>
        <textarea
          className="mt-1 block w-full rounded-[5px] border border-border bg-background px-3 py-2"
          id="message"
          name="message"
          rows={5}
          required
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit Enquiry"}
      </button>

      {status && (
        <p role="status" aria-live="polite" className="mt-3">
          {status}
        </p>
      )}
    </form>
  );
}
