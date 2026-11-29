"use client";

import { useState } from "react";

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = (await res.json()) as { message?: string };
      if (!res.ok) throw new Error(data.message ?? "Something went wrong");
      setStatus("ok");
      setMessage(data.message ?? "You're on the list.");
      setEmail("");
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Failed to subscribe");
    }
  }

  return (
    <div className={compact ? "" : "border border-line bg-band p-6"}>
      {!compact ? (
        <>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-accent">
            Newsletter
          </p>
          <h3 className="mt-2 font-display text-2xl">Weekly recruiting notes</h3>
          <p className="mt-2 text-sm text-muted">
            Get the task list, playbook updates, and one insight you can teach
            your team.
          </p>
        </>
      ) : (
        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
          Newsletter
        </p>
      )}

      <form onSubmit={onSubmit} className="mt-4 flex flex-col gap-2 sm:flex-row">
        <label className="sr-only" htmlFor="newsletter-email">
          Email
        </label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@email.com"
          className="w-full border border-line bg-background px-3 py-2.5 text-sm outline-none focus:border-accent"
        />
        <button
          type="submit"
          disabled={status === "loading"}
          className="bg-foreground px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-background disabled:opacity-60"
        >
          {status === "loading" ? "..." : "Subscribe"}
        </button>
      </form>

      {message ? (
        <p
          className={`mt-2 text-sm ${status === "error" ? "text-red-700" : "text-muted"}`}
        >
          {message}
        </p>
      ) : null}
    </div>
  );
}
