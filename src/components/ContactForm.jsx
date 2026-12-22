import { useState } from "react";

const FIELD_CLASSES =
  "w-full rounded-xl border border-fg/15 bg-surface px-4 py-3 text-fg transition-colors hover:border-fg/30 focus:border-olive focus:outline-2 focus:outline-olive/40";

export const ContactForm = () => {
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"

  const handleSubmit = async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!response.ok) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mt-8 max-w-xl space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="block font-medium">Name</span>
          <input
            name="name"
            autoComplete="name"
            maxLength={100}
            required
            className={FIELD_CLASSES}
          />
        </label>
        <label className="block space-y-2">
          <span className="block font-medium">Email</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            required
            className={FIELD_CLASSES}
          />
        </label>
      </div>
      <label className="block space-y-2">
        <span className="block font-medium">Message</span>
        <textarea
          name="message"
          rows={5}
          maxLength={5000}
          required
          className={FIELD_CLASSES}
        />
      </label>

      {/* Honeypot, checked in api/contact.js */}
      <input
        name="extra"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
      />

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-xl bg-olive px-7 py-3.5 font-semibold text-ink transition-colors hover:bg-olive/85 disabled:opacity-60 light:text-surface"
      >
        {status === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" className="font-medium text-sage empty:hidden">
        {status === "sent" && "Thanks! Your message is on its way."}
        {status === "error" &&
          "Something went wrong. Please use the email address below instead."}
      </p>
    </form>
  );
};
