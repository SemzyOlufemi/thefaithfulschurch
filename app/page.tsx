import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/Button";
import Eyebrow from "@/components/Eyebrow";
import ArchFrame from "@/components/ArchFrame";
import Icon, { IconName } from "@/components/icons";
import {
  churchAddress,
  events,
  ministries,
  sermons,
  serviceTimes,
  tagline,
} from "@/lib/data";
import { formatDate } from "@/lib/format";

const featuredSermon = sermons[0];
const upcomingEvents = events.slice(0, 3);

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative flex min-h-[92vh] items-center overflow-hidden bg-purple-deep">
        <Image
          src="https://images.unsplash.com/photo-1438032005730-c779502df39b?q=80&w=1800&auto=format&fit=crop"
          alt="Congregation gathered in worship"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-purple-deep via-purple-deep/80 to-purple-deep/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-purple-deep/90 via-transparent to-purple-deep/60" />

        <div className="relative z-10 mx-auto w-full max-w-5xl px-4 py-24 text-center sm:px-6 lg:px-8">
          <Eyebrow tone="gold">
            <span className="mx-auto">Welcome Home</span>
          </Eyebrow>
          <h1 className="font-display mt-6 text-balance text-4xl font-semibold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
            The Faithfuls Church
            <span className="block text-gold">Worldwide</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-balance font-display text-lg italic leading-relaxed text-white/85 sm:text-xl">
            &ldquo;{tagline}&rdquo;
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton href="/contact" variant="gold" className="w-full sm:w-auto">
              Join Us Sunday
            </LinkButton>
            <LinkButton href="/sermons" variant="outline" className="w-full sm:w-auto">
              Watch Sermons
            </LinkButton>
          </div>
        </div>
      </section>

      {/* QUICK INFO BAR */}
      <section className="border-b border-gold/15 bg-purple-bright text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0 lg:px-8">
          <div className="flex items-center gap-4 px-6 py-6">
            <Icon name="clock" className="h-6 w-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">Sunday Service</p>
              <p className="font-display text-lg">9:00 AM</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-6 py-6">
            <Icon name="calendar" className="h-6 w-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">Mid-Week</p>
              <p className="font-display text-lg">1st Wed · 5:00 PM</p>
            </div>
          </div>
          <div className="flex items-center gap-4 px-6 py-6">
            <Icon name="location" className="h-6 w-6 shrink-0 text-gold" />
            <div>
              <p className="text-xs uppercase tracking-widest text-white/60">Location</p>
              <p className="font-display text-lg">Maryland, Lagos</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <ArchFrame
            src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1200&auto=format&fit=crop"
            alt="Members of The Faithfuls Church in fellowship"
            className="h-[420px] w-full"
          />
          <div>
            <Eyebrow>Who We Are</Eyebrow>
            <h2 className="font-display mt-4 text-3xl font-semibold text-purple-deep sm:text-4xl">
              A family where you discover who God made you to be
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/75">
              The Faithfuls Church (Worldwide) is a Pentecostal family committed
              to helping every member discover their God-given identity,
              grow deep roots in Scripture, and carry that transformation to
              the nations. From Maryland, Lagos, we gather to worship boldly,
              study the Word faithfully, and go out to serve courageously —
              because we believe faith was never meant to stay within four walls.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 font-semibold text-purple-bright hover:text-purple-deep"
            >
              Learn More About Us
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FEATURED SERMON */}
      <section className="bg-purple-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>This Week&rsquo;s Word</Eyebrow>
          <h2 className="font-display mt-4 text-3xl font-semibold text-purple-deep sm:text-4xl">
            Featured Sermon
          </h2>

          <div className="mt-10 grid gap-0 overflow-hidden rounded-3xl bg-white shadow-xl shadow-purple-deep/10 lg:grid-cols-2">
            <div className="relative h-72 lg:h-full">
              <Image
                src={featuredSermon.thumbnail}
                alt={featuredSermon.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/70 via-transparent to-transparent lg:bg-gradient-to-r" />
            </div>
            <div className="flex flex-col justify-center p-8 sm:p-12">
              <span className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
                {featuredSermon.series}
              </span>
              <h3 className="font-display mt-3 text-2xl font-semibold text-purple-deep sm:text-3xl">
                {featuredSermon.title}
              </h3>
              <p className="mt-4 text-sm text-ink/70">
                {featuredSermon.speaker} &middot; {formatDate(featuredSermon.date)} &middot;{" "}
                {featuredSermon.duration}
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <LinkButton href="/sermons" variant="purple">
                  Watch Now
                </LinkButton>
                <LinkButton href="/sermons" variant="outline">
                  Listen
                </LinkButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* UPCOMING EVENTS PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Eyebrow>Save the Date</Eyebrow>
            <h2 className="font-display mt-4 text-3xl font-semibold text-purple-deep sm:text-4xl">
              Upcoming Events
            </h2>
          </div>
          <Link
            href="/ministries-events#events"
            className="font-semibold text-purple-bright hover:text-purple-deep"
          >
            View All Events →
          </Link>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-deep/10 bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              <div className="relative h-44 w-full overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wide text-purple-deep">
                  {formatDate(event.date)}
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-purple-deep">
                  {event.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {event.description}
                </p>
                <Link
                  href="/ministries-events#events"
                  className="mt-4 text-sm font-semibold text-purple-bright hover:text-purple-deep"
                >
                  Learn More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MINISTRIES BENTO GRID */}
      <section className="bg-purple-deep py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow tone="gold">Get Connected</Eyebrow>
          <h2 className="font-display mt-4 text-3xl font-semibold text-white sm:text-4xl">
            Our Ministries
          </h2>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {ministries.map((ministry, i) => (
              <div
                key={ministry.id}
                className={`group relative flex flex-col justify-end overflow-hidden rounded-2xl border border-gold/20 bg-purple-bright/30 p-6 transition-colors hover:border-gold/60 ${
                  i === 0 ? "col-span-2 min-h-[220px] sm:col-span-1 lg:col-span-2" : "min-h-[220px]"
                }`}
              >
                <Icon
                  name={ministry.icon as IconName}
                  className="mb-4 h-9 w-9 text-gold"
                />
                <h3 className="font-display text-lg font-semibold text-white">
                  {ministry.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">
                  {ministry.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <LinkButton href="/ministries-events" variant="gold">
              Explore All Ministries
            </LinkButton>
          </div>
        </div>
      </section>

      {/* GIVING CTA BANNER */}
      <section className="relative overflow-hidden bg-gold py-16">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-purple-deep/10" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-purple-deep/10" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-purple-deep sm:text-4xl">
            Your Seed Sows Into the Kingdom
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-purple-deep/80">
            Give cheerfully and securely online — every gift helps us reach
            Maryland, Lagos, and the nations with the Gospel.
          </p>
          <div className="mt-8">
            <LinkButton href="/give" variant="purple">
              Give Now
            </LinkButton>
          </div>
        </div>
      </section>

      <p className="sr-only">{churchAddress}</p>
      <p className="sr-only">
        {serviceTimes.map((s) => s.value).join(", ")}
      </p>
    </>
  );
}
