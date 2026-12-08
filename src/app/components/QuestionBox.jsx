"use client";

import React, { useState } from "react";

export default function QuestionBox() {
  const [status, setStatus] = useState("idle"); // "idle" | "submitting" | "success" | "error"
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    const question = String(formData.get("question") ?? "").trim();
    if (!question) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (!accessKey) {
      setStatus("error");
      setFeedback("Missing form access key in environment variables.");
      return;
    }

    setStatus("submitting");
    setFeedback("");

    formData.append("access_key", accessKey);
    formData.append("subject", "New Question from Portfolio Bonus Info");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setFeedback("Question sent! Thanks for asking.");
        form.reset();
      } else {
        setStatus("error");
        setFeedback(data.message || "Could not send your question. Try again.");
      }
    } catch {
      setStatus("error");
      setFeedback("Network error while sending your question.");
    }
  }

  return (
    <section
      aria-labelledby="ask-question-heading"
      className="rounded-2xl border-2 border-base-content/20 bg-base-200/60 p-4 sm:p-5"
    >
      <h2 id="ask-question-heading" className="text-lg font-semibold">
        Ask Me Anything!! ⸜(｡˃ ᵕ ˂ )⸝♡
      </h2>
      <p className="mt-1 text-xs text-base-content/75 sm:text-sm">
        Have a question about my work or interests? Ask me here and I may post my response below :)
      </p>

      <form onSubmit={handleSubmit} className="mt-3 flex flex-col gap-3">
        {/* Honeypot anti-spam field (hidden from normal users) */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
        />

        <input
          type="email"
          name="email"
          placeholder="Your email (optional)"
          className="w-full rounded-xl border border-base-content/20 bg-base-100 px-3.5 py-2 text-sm text-base-content placeholder:text-base-content/50 focus:border-base-content/60 focus:outline-none"
        />

        <textarea
          name="question"
          rows={3}
          required
          placeholder="Type your question here..."
          className="w-full rounded-xl border border-base-content/20 bg-base-100 px-3.5 py-2 text-sm text-base-content placeholder:text-base-content/50 focus:border-base-content/60 focus:outline-none"
        />

        <div className="flex items-center justify-between gap-3">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="cursor-pointer rounded-xl bg-primary px-4 py-2 text-sm font-medium text-primary-content transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting" ? "Sending..." : "Send Question"}
          </button>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`text-xs font-medium ${
                status === "error" ? "text-error" : "text-base-content/85"
              }`}
            >
              {feedback}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
