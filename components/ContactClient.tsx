"use client";

import React, { useState } from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { executiveProfile } from "@/lib/data/executive";

const enquiryTypes = [
  "Strategic partnership",
  "Speaking engagement",
  "Media enquiry",
  "Advisory opportunity",
  "General introduction",
];

export function ContactClient() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    organisation: "",
    enquiryType: enquiryTypes[0],
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!form.fullName.trim()) next.fullName = "Please enter your full name.";
    if (!form.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = "Please include a brief message (at least 10 characters).";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-ivory text-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
        {/* Left: Typography & Portrait */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <p className="text-xs tracking-[0.22em] uppercase text-olive">
              CORRESPONDENCE · ILLUSTRATIVE DEMO
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.08]">
              A conversation starts here.
            </h1>
            <p className="text-base text-ink/75 leading-relaxed">
              For professional introductions, strategic opportunities, speaking
              engagements, and media enquiries.
            </p>
          </div>

          <div className="relative aspect-[4/3] bg-paper overflow-hidden">
            <Image
              src="/images/closing-architecture.jpg"
              alt="Architectural colonnade"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
              priority
            />
          </div>

          <div className="pt-4 border-t border-stone/70 space-y-2 text-sm">
            <p className="text-xs tracking-[0.18em] uppercase text-olive">
              Direct Office (Placeholder)
            </p>
            <p className="text-ink font-medium">{executiveProfile.email}</p>
            <p className="text-ink/70">{executiveProfile.location}</p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-7 bg-paper/70 border border-stone/80 p-8 md:p-12">
          {submitted ? (
            <div className="py-12 space-y-6">
              <CheckCircle2 className="w-10 h-10 text-olive" />
              <h2 className="font-serif text-3xl font-light text-ink">
                Thank you for reaching out.
              </h2>
              <p className="text-base text-ink/80 leading-relaxed">
                Thank you for reaching out. Your message has been prepared
                successfully in this demonstration.
              </p>
              <p className="text-xs text-olive">
                Note: This is a frontend-only demonstration; no email was
                transmitted to a backend server.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setForm({
                    fullName: "",
                    email: "",
                    organisation: "",
                    enquiryType: enquiryTypes[0],
                    message: "",
                  });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 border border-ink/30 text-xs tracking-[0.16em] uppercase text-ink hover:bg-ink hover:text-ivory transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                  >
                    Full name *
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                    placeholder="e.g. Eleanor Vance"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700 mt-1.5">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                  >
                    Email address *
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                    placeholder="name@organisation.com"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1.5">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="organisation"
                    className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                  >
                    Organisation
                  </label>
                  <input
                    id="organisation"
                    type="text"
                    value={form.organisation}
                    onChange={(e) =>
                      setForm({ ...form, organisation: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                    placeholder="Company or institution"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiryType"
                    className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                  >
                    Enquiry type
                  </label>
                  <select
                    id="enquiryType"
                    value={form.enquiryType}
                    onChange={(e) =>
                      setForm({ ...form, enquiryType: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-ivory border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                  >
                    {enquiryTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-[0.16em] uppercase text-olive mb-2"
                >
                  Message *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-ivory border border-stone text-sm text-ink focus:outline-none focus:border-bronze"
                  placeholder="How can we collaborate?"
                />
                {errors.message && (
                  <p className="text-xs text-red-700 mt-1.5">
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-ink text-ivory text-xs tracking-[0.18em] uppercase font-medium hover:bg-bronze transition-colors"
              >
                <span>Prepare message</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
