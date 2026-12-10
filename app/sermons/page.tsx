"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Eyebrow from "@/components/Eyebrow";
import { Button } from "@/components/Button";
import { sermons, seriesList, speakerList, topicList } from "@/lib/data";
import { formatDate } from "@/lib/format";

export default function SermonsPage() {
  const [series, setSeries] = useState("All");
  const [speaker, setSpeaker] = useState("All");
  const [topic, setTopic] = useState("All");

  const filtered = useMemo(() => {
    return sermons.filter(
      (s) =>
        (series === "All" || s.series === series) &&
        (speaker === "All" || s.speaker === speaker) &&
        (topic === "All" || s.topic === topic)
    );
  }, [series, speaker, topic]);

  const resetFilters = () => {
    setSeries("All");
    setSpeaker("All");
    setTopic("All");
  };

  return (
    <>
      {/* HEADER */}
      <section className="bg-purple-deep py-20 text-center text-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Eyebrow tone="gold">
            <span className="mx-auto">The Word Preached</span>
          </Eyebrow>
          <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">
            Sermons
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Catch up on messages that will root you in the Word and send you
            out with purpose. Watch or listen anytime, anywhere.
          </p>
        </div>
      </section>

      {/* FILTER BAR */}
      <section className="border-b border-purple-deep/10 bg-white/80 py-6 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-4 px-4 sm:px-6 lg:px-8">
          <FilterSelect
            label="Series"
            value={series}
            onChange={setSeries}
            options={seriesList}
          />
          <FilterSelect
            label="Speaker"
            value={speaker}
            onChange={setSpeaker}
            options={speakerList}
          />
          <FilterSelect
            label="Topic"
            value={topic}
            onChange={setTopic}
            options={topicList}
          />
          <button
            onClick={resetFilters}
            className="ml-auto text-sm font-semibold text-purple-bright hover:text-purple-deep"
          >
            Clear Filters
          </button>
        </div>
      </section>

      {/* SERMON GRID */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <p className="mb-6 text-sm text-ink/60">
          Showing {filtered.length} of {sermons.length} sermons
        </p>
        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-purple-deep/20 py-20 text-center text-ink/60">
            No sermons match those filters yet. Try clearing a filter.
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {filtered.map((sermon) => (
              <div
                key={sermon.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-purple-deep/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-deep/10"
              >
                <div className="relative h-40 w-full overflow-hidden">
                  <Image
                    src={sermon.thumbnail}
                    alt={sermon.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute bottom-3 left-3 rounded-full bg-purple-deep/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-gold">
                    {sermon.series}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-base font-semibold leading-snug text-purple-deep">
                    {sermon.title}
                  </h3>
                  <p className="mt-2 text-xs text-ink/60">
                    {sermon.speaker}
                  </p>
                  <p className="mt-1 text-xs text-ink/45">
                    {formatDate(sermon.date)} &middot; {sermon.duration}
                  </p>
                  <div className="mt-4 flex gap-2">
                    <Button variant="purple" className="flex-1 !px-3 !py-2 text-xs">
                      Watch
                    </Button>
                    <Button variant="outline" className="flex-1 !px-3 !py-2 text-xs">
                      Listen
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

function FilterSelect({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: string[];
}) {
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="font-semibold text-ink/70">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded-full border border-purple-deep/20 bg-white px-4 py-2 text-sm text-ink focus:border-gold focus:outline-none"
      >
        <option value="All">All</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </label>
  );
}
