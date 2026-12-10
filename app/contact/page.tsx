"use client";

import { FormEvent, useState } from "react";
import Eyebrow from "@/components/Eyebrow";
import { Button } from "@/components/Button";
import Icon from "@/components/icons";
import { churchAddress, churchEmail, churchPhone, serviceTimes } from "@/lib/data";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* HEADER */}
      <section className="bg-purple-deep py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Eyebrow tone="gold">
            <span className="mx-auto">The Faithfuls Church (Worldwide)</span>
          </Eyebrow>
          <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">
            We&rsquo;d Love to Hear From You
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Whether you have a question, a prayer request, or just want to say
            hello — reach out. Our team responds within 48 hours.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-5">
          {/* FORM */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-3xl border border-gold/30 bg-purple-mist p-10 text-center">
                <h2 className="font-display text-2xl font-semibold text-purple-deep">
                  Message Sent
                </h2>
                <p className="mt-3 max-w-sm text-ink/70">
                  Thank you for reaching out to The Faithfuls Church. We&rsquo;ll
                  be in touch soon.
                </p>
                <Button
                  variant="purple"
                  className="mt-6"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Message
                </Button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-3xl border border-purple-deep/10 bg-white p-6 shadow-lg shadow-purple-deep/5 sm:p-10"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                      Full Name
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="Jane Doe"
                      className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                      Email Address
                    </label>
                    <input
                      required
                      type="email"
                      placeholder="jane@email.com"
                      className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                      Phone Number <span className="normal-case text-ink/30">(optional)</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+234 800 000 0000"
                      className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                      Subject
                    </label>
                    <input
                      required
                      type="text"
                      placeholder="How can we help?"
                      className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                    Message
                  </label>
                  <textarea
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                  />
                </div>

                <Button type="submit" variant="gold" className="w-full text-base">
                  Submit Message
                </Button>
              </form>
            )}
          </div>

          {/* DETAILS */}
          <div className="lg:col-span-2 space-y-8">
            <div className="rounded-3xl border border-purple-deep/10 bg-white p-8 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-purple-deep">
                Contact Details
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex gap-3">
                  <Icon name="location" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-ink/70">{churchAddress}</span>
                </li>
                <li className="flex gap-3">
                  <Icon name="phone" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-ink/70">{churchPhone}</span>
                </li>
                <li className="flex gap-3">
                  <Icon name="mail" className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
                  <span className="text-ink/70">{churchEmail}</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl bg-purple-deep p-8 text-white">
              <h2 className="font-display text-lg font-semibold text-gold">
                Service Times
              </h2>
              <ul className="mt-5 space-y-4 text-sm">
                {serviceTimes.map((s) => (
                  <li key={s.label} className="flex justify-between gap-4 border-b border-white/10 pb-3 last:border-0">
                    <span className="text-white/85">{s.label}</span>
                    <span className="shrink-0 text-right text-white/60">{s.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* MAP */}
            <div className="overflow-hidden rounded-3xl border border-purple-deep/10 shadow-sm">
              <iframe
                title="The Faithfuls Church location map"
                src="https://www.google.com/maps?q=Ikorodu+Road+Maryland+Lagos&output=embed"
                className="h-64 w-full grayscale-[10%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
