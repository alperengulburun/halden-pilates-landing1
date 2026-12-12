"use server";

import { validateBooking, type BookingState } from "@/lib/booking";

/**
 * Handles the "book a free trial class" form.
 *
 * In a real client project this is where the lead goes to the CRM
 * (e.g. a GoHighLevel / HubSpot webhook) or an email service.
 * Set BOOKING_WEBHOOK_URL to forward leads as JSON; without it the
 * lead is only logged on the server, which is enough for the demo.
 */
export async function bookTrial(_prev: BookingState, formData: FormData): Promise<BookingState> {
  // Honeypot field: real users never fill it, simple bots do.
  if (typeof formData.get("company") === "string" && formData.get("company") !== "") {
    return { status: "success", firstName: "there", classType: "mat" };
  }

  const result = validateBooking(formData);
  if (!result.ok) {
    return { status: "error", errors: result.errors, values: result.values };
  }

  const lead = { ...result.data, createdAt: new Date().toISOString(), source: "landing-page" };

  const webhook = process.env.BOOKING_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } catch (err) {
      console.error("Failed to forward booking lead", err);
      return {
        status: "error",
        errors: { name: "Something went wrong on our side. Please try again in a minute." },
        values: result.data,
      };
    }
  } else {
    console.log("New trial booking", lead);
  }

  return {
    status: "success",
    firstName: result.data.name.split(" ")[0],
    classType: result.data.classType,
  };
}
