"use client";

import { FormEvent, useState } from "react";
import Eyebrow from "@/components/Eyebrow";
import { Button } from "@/components/Button";
import Icon from "@/components/icons";

const funds = [
  { id: "general", label: "General Fund" },
  { id: "building", label: "Building Fund" },
  { id: "missions", label: "Missions" },
  { id: "outreach", label: "Outreach" },
];

const presetAmounts = [10, 25, 50, 100];

export default function GivePage() {
  const [fund, setFund] = useState(funds[0].id);
  const [amount, setAmount] = useState<number | null>(25);
  const [customAmount, setCustomAmount] = useState("");
  const [frequency, setFrequency] = useState<"one-time" | "recurring">("one-time");
  const [recurringInterval, setRecurringInterval] = useState<"weekly" | "monthly">("monthly");
  const [submitted, setSubmitted] = useState(false);

  const finalAmount = customAmount ? Number(customAmount) : amount;

  const handlePreset = (value: number) => {
    setAmount(value);
    setCustomAmount("");
  };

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
            <span className="mx-auto">Sow a Seed</span>
          </Eyebrow>
          <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">
            Give
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            &ldquo;Give, and it will be given to you.&rdquo; Every gift you sow
            helps us disciple believers, maintain our house of worship, and
            send the Gospel to the nations. Thank you for partnering with us.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        {submitted ? (
          <div className="rounded-3xl border border-gold/30 bg-purple-mist p-10 text-center">
            <h2 className="font-display text-2xl font-semibold text-purple-deep">
              Thank You for Your Generosity 🙏🏽
            </h2>
            <p className="mt-3 text-ink/70">
              Your {frequency === "recurring" ? `${recurringInterval} recurring` : "one-time"}{" "}
              gift of £{finalAmount || 0} to the {funds.find((f) => f.id === fund)?.label} has
              been received. A confirmation has been sent to your email.
            </p>
            <Button
              variant="purple"
              className="mt-6"
              onClick={() => setSubmitted(false)}
            >
              Make Another Gift
            </Button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-10 rounded-3xl border border-purple-deep/10 bg-white p-6 shadow-lg shadow-purple-deep/5 sm:p-10"
          >
            {/* FUND SELECTOR */}
            <div>
              <h2 className="font-display text-lg font-semibold text-purple-deep">
                1. Choose a Fund
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {funds.map((f) => (
                  <button
                    type="button"
                    key={f.id}
                    onClick={() => setFund(f.id)}
                    className={`rounded-xl border px-3 py-3 text-sm font-semibold transition-colors ${
                      fund === f.id
                        ? "border-gold bg-purple-deep text-gold"
                        : "border-purple-deep/15 text-ink/70 hover:border-purple-bright"
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>

            {/* AMOUNT */}
            <div>
              <h2 className="font-display text-lg font-semibold text-purple-deep">
                2. Select an Amount
              </h2>
              <div className="mt-4 grid grid-cols-4 gap-3">
                {presetAmounts.map((value) => (
                  <button
                    type="button"
                    key={value}
                    onClick={() => handlePreset(value)}
                    className={`rounded-xl border px-3 py-3 text-sm font-bold transition-colors ${
                      amount === value && !customAmount
                        ? "border-gold bg-gold text-purple-deep"
                        : "border-purple-deep/15 text-ink/70 hover:border-gold"
                    }`}
                  >
                    £{value}
                  </button>
                ))}
              </div>
              <div className="mt-3">
                <label className="text-xs font-semibold uppercase tracking-wide text-ink/50">
                  Custom Amount (£)
                </label>
                <input
                  type="number"
                  min={1}
                  placeholder="Enter another amount"
                  value={customAmount}
                  onChange={(e) => {
                    setCustomAmount(e.target.value);
                    setAmount(null);
                  }}
                  className="mt-1 w-full rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            {/* FREQUENCY */}
            <div>
              <h2 className="font-display text-lg font-semibold text-purple-deep">
                3. Giving Frequency
              </h2>
              <div className="mt-4 inline-flex rounded-full border border-purple-deep/15 p-1">
                <button
                  type="button"
                  onClick={() => setFrequency("one-time")}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    frequency === "one-time"
                      ? "bg-purple-deep text-white"
                      : "text-ink/60"
                  }`}
                >
                  One-Time
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency("recurring")}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    frequency === "recurring"
                      ? "bg-purple-deep text-white"
                      : "text-ink/60"
                  }`}
                >
                  Recurring
                </button>
              </div>
              {frequency === "recurring" && (
                <div className="mt-4 flex gap-3">
                  {(["weekly", "monthly"] as const).map((interval) => (
                    <button
                      type="button"
                      key={interval}
                      onClick={() => setRecurringInterval(interval)}
                      className={`rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-wide transition-colors ${
                        recurringInterval === interval
                          ? "border-gold bg-gold text-purple-deep"
                          : "border-purple-deep/15 text-ink/60"
                      }`}
                    >
                      {interval}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* DONOR FORM */}
            <div>
              <h2 className="font-display text-lg font-semibold text-purple-deep">
                4. Your Details
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Full Name"
                  className="rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none sm:col-span-2"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  className="rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none sm:col-span-2"
                />
                <input
                  required
                  type="text"
                  placeholder="Card Number"
                  inputMode="numeric"
                  className="rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none sm:col-span-2"
                />
                <input
                  required
                  type="text"
                  placeholder="MM / YY"
                  className="rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                />
                <input
                  required
                  type="text"
                  placeholder="CVC"
                  inputMode="numeric"
                  className="rounded-xl border border-purple-deep/15 px-4 py-3 text-sm focus:border-gold focus:outline-none"
                />
              </div>
            </div>

            <Button type="submit" variant="gold" className="w-full text-base">
              Give £{finalAmount || 0}{" "}
              {frequency === "recurring" ? `/ ${recurringInterval}` : "now"}
            </Button>

            {/* TRUST BADGES */}
            <div className="flex flex-wrap items-center justify-center gap-6 border-t border-purple-deep/10 pt-6 text-xs text-ink/50">
              <span className="flex items-center gap-2">
                <Icon name="shield" className="h-4 w-4 text-purple-bright" />
                256-bit SSL Encrypted
              </span>
              <span className="flex items-center gap-2">
                <Icon name="heart" className="h-4 w-4 text-purple-bright" />
                PCI-DSS Compliant
              </span>
              <span className="flex items-center gap-2">
                <Icon name="hands" className="h-4 w-4 text-purple-bright" />
                Trusted by 1,000+ Givers
              </span>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
