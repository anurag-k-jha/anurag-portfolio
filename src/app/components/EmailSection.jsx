"use client";

import { useState } from "react";

export default function EmailSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus("");

    const form = event.currentTarget;

    const data = {
      email: form.email.value,
      subject: form.subject.value,
      message: form.message.value,
    };

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "The message could not be sent.");
      }

      setStatus("Your message has been sent successfully.");
      form.reset();
    } catch (error) {
      setStatus(
        error.message ||
          "Unable to send your message. Please contact me by email instead."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section id="contact" className="scroll-mt-28 py-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-[#E11D48]">
            Get in touch
          </p>
          <h2 className="mb-5 text-3xl font-bold text-white sm:text-4xl">
            Let&apos;s Connect
          </h2>

          <p className="max-w-lg leading-8 text-[#A1A1AA]">
            Have an opportunity, project idea, collaboration proposal or
            question? I&apos;d be happy to connect. Send me a message and
            I&apos;ll get back to you.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://github.com/anurag-k-jha"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#3F3F46] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E11D48] hover:text-[#E11D48]"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/anurag-k-jha/"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[#3F3F46] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E11D48] hover:text-[#E11D48]"
            >
              LinkedIn
            </a>

            <a
              href="mailto:anuragjha.direct@gmail.com"
              className="rounded-full border border-[#3F3F46] px-5 py-3 text-sm font-semibold text-white transition hover:border-[#E11D48] hover:text-[#E11D48]"
            >
              Email Me
            </a>
          </div>

          <p className="mt-5 text-sm text-[#A1A1AA]">
            anuragjha.direct@gmail.com
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-[#27272A] bg-[#18181B] p-6"
        >
          <div className="mb-5">
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-white"
            >
              Your email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="Enter your email address"
              className="w-full rounded-lg border border-[#3F3F46] bg-[#09090B] px-4 py-3 text-white outline-none placeholder:text-[#71717A] focus:border-[#E11D48]"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-white"
            >
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              required
              placeholder="Opportunity or collaboration"
              className="w-full rounded-lg border border-[#3F3F46] bg-[#09090B] px-4 py-3 text-white outline-none placeholder:text-[#71717A] focus:border-[#E11D48]"
            />
          </div>

          <div className="mb-5">
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-white"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Write your message here..."
              className="w-full resize-y rounded-lg border border-[#3F3F46] bg-[#09090B] px-4 py-3 text-white outline-none placeholder:text-[#71717A] focus:border-[#E11D48]"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-[#E11D48] px-5 py-3 font-semibold text-white transition hover:bg-[#BE123C] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Sending..." : "Send Message"}
          </button>

          {status && (
            <p role="status" className="mt-4 text-sm text-[#D4D4D8]">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}