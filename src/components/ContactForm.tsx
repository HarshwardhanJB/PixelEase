"use client";

import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Feature Request");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please enter a message of at least 10 characters.");
      return;
    }

    const subject = encodeURIComponent(
      `[PixelEase] ${topic} from ${name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`
    );
    window.location.href = `mailto:hello@pixelease.app?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
        <div className="flex items-center gap-2 text-emerald-800">
          <CheckCircle2 className="h-5 w-5" />
          <h2 className="text-base font-semibold">Email Draft Prepared</h2>
        </div>
        <p className="mt-2 text-sm text-emerald-700">
          Your default email client has been opened with a pre-filled message to{" "}
          <span className="font-mono font-medium">hello@pixelease.app</span>.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setMessage("");
          }}
          className="mt-4 rounded-lg border border-emerald-300 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-800 hover:bg-emerald-100"
        >
          Compose another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4 rounded-xl border border-[#E8D6C1] bg-[#FFF9F1] p-6 shadow-[0_6px_22px_-12px_rgba(56,35,19,0.12)]"
    >
      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
        >
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-xs font-semibold text-[#382313]">
            Your Name
          </span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-1.5 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3.5 py-2.5 text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
          />
        </label>

        <label className="block">
          <span className="text-xs font-semibold text-[#382313]">
            Email Address
          </span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="alex@example.com"
            className="mt-1.5 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3.5 py-2.5 text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-xs font-semibold text-[#382313]">Topic</span>
        <select
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="mt-1.5 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3.5 py-2.5 text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
        >
          <option value="Feature Request">
            Feature Request / Preset Suggestion
          </option>
          <option value="Bug Report">Bug Report</option>
          <option value="Sponsorship">Sponsorship Inquiry</option>
          <option value="General Question">General Question</option>
          <option value="Privacy Inquiry">Privacy Inquiry</option>
        </select>
      </label>

      <label className="block">
        <span className="text-xs font-semibold text-[#382313]">Message</span>
        <textarea
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us what social preset, workflow improvement, or bug you encountered..."
          className="mt-1.5 w-full rounded-lg border border-[#E8D6C1] bg-[#FFF5E8] px-3.5 py-2.5 text-sm text-[#382313] focus:border-[#D96A22] focus:bg-[#FFF9F1] focus:ring-1 focus:ring-[#D96A22] focus:outline-none"
        />
      </label>

      <button
        type="submit"
        className="w-full rounded-lg bg-[#D96A22] px-5 py-2.5 text-sm font-medium text-[#FFF9F1] shadow-xs transition-colors hover:bg-[#C25A18] sm:w-auto"
      >
        Open Email Draft
      </button>
    </form>
  );
}
