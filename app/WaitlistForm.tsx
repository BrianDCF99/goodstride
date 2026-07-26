"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "loading" | "success" | "error";

export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("loading");
    setMessage("");

    const form = event.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          dogName: data.get("dogName"),
          breed: data.get("breed"),
          dogAge: data.get("dogAge"),
          company: data.get("company"),
        }),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "We couldn’t save your spot just yet.");
      }

      setState("success");
      setMessage(result.message || "You’re in the founding pack.");
      form.reset();
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  if (state === "success") {
    return (
      <div className={`form-success ${compact ? "compact" : ""}`} role="status">
        <span className="success-check" aria-hidden="true">✓</span>
        <div>
          <strong>Welcome to the pack.</strong>
          <p>{message} We’ll keep the tail-wagging updates occasional.</p>
        </div>
      </div>
    );
  }

  return (
    <form className={`waitlist-form ${compact ? "compact" : ""}`} onSubmit={submit}>
      <div className="form-grid">
        <div className="field">
          <label htmlFor={compact ? "email-footer" : "email"}>Email address</label>
          <input
            id={compact ? "email-footer" : "email"}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="you@yourpack.com"
            required
            aria-describedby={state === "error" ? "form-error" : undefined}
          />
        </div>
        <div className="field">
          <label htmlFor={compact ? "dog-name-footer" : "dogName"}>Your dog’s name</label>
          <input
            id={compact ? "dog-name-footer" : "dogName"}
            name="dogName"
            type="text"
            autoComplete="off"
            placeholder="Moose, maybe?"
            maxLength={60}
            required
          />
        </div>
        <div className="field">
          <label htmlFor={compact ? "breed-footer" : "breed"}>Breed</label>
          <input
            id={compact ? "breed-footer" : "breed"}
            name="breed"
            type="text"
            autoComplete="off"
            placeholder="Golden retriever or mix"
            maxLength={80}
            required
          />
        </div>
        <div className="field">
          <label htmlFor={compact ? "dog-age-footer" : "dogAge"}>Age <span>(optional)</span></label>
          <input
            id={compact ? "dog-age-footer" : "dogAge"}
            name="dogAge"
            type="number"
            inputMode="decimal"
            placeholder="4"
            min="0"
            max="40"
            step="0.1"
          />
        </div>
        <div className="honeypot" aria-hidden="true">
          <label htmlFor={compact ? "company-footer" : "company"}>Company</label>
          <input id={compact ? "company-footer" : "company"} name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>
      <button className="primary-button" type="submit" disabled={state === "loading"}>
        <span>{state === "loading" ? "Saving your spot…" : "Join the founding pack"}</span>
        <span className="button-arrow" aria-hidden="true">↗</span>
      </button>
      <p className="form-note">No spam. No pressure. Just launch news and an early-paw discount.</p>
      {state === "error" && <p className="form-error" id="form-error" role="alert">{message}</p>}
    </form>
  );
}
