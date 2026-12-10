import Image from "next/image";
import Eyebrow from "@/components/Eyebrow";
import { Button, LinkButton } from "@/components/Button";
import Icon, { IconName } from "@/components/icons";
import { events, ministries } from "@/lib/data";
import { formatDate } from "@/lib/format";

export default function MinistriesEventsPage() {
  return (
    <>
      {/* HEADER */}
      <section className="bg-purple-deep py-20 text-center text-white">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <Eyebrow tone="gold">
            <span className="mx-auto">Find Your Place</span>
          </Eyebrow>
          <h1 className="font-display mt-4 text-4xl font-semibold sm:text-5xl">
            Ministries &amp; Events
          </h1>
          <p className="mt-4 text-base leading-relaxed text-white/75">
            Discover a community to grow in, and mark your calendar for what&rsquo;s next.
          </p>
        </div>
      </section>

      {/* MINISTRIES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <Eyebrow>Ministries</Eyebrow>
        <h2 className="font-display mt-4 text-3xl font-semibold text-purple-deep sm:text-4xl">
          Grow &amp; Serve With Us
        </h2>

        <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ministries.map((ministry) => (
            <div
              key={ministry.id}
              className="group flex flex-col overflow-hidden rounded-2xl border border-purple-deep/10 bg-white shadow-sm transition-shadow hover:shadow-xl"
            >
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={ministry.image}
                  alt={ministry.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-deep/80 via-purple-deep/10 to-transparent" />
                <div className="absolute bottom-4 left-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold">
                  <Icon
                    name={ministry.icon as IconName}
                    className="h-5 w-5 text-purple-deep"
                  />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-lg font-semibold text-purple-deep">
                  {ministry.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">
                  {ministry.description}
                </p>
                <Button variant="purple" className="mt-5 w-full">
                  Get Involved
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EVENTS */}
      <section id="events" className="scroll-mt-24 bg-purple-mist py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Eyebrow>Events</Eyebrow>
          <h2 className="font-display mt-4 text-3xl font-semibold text-purple-deep sm:text-4xl">
            Upcoming Events
          </h2>

          <div className="mt-10 space-y-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="flex flex-col gap-6 overflow-hidden rounded-2xl border border-purple-deep/10 bg-white p-4 shadow-sm transition-shadow hover:shadow-lg sm:flex-row sm:items-center sm:p-6"
              >
                <div className="relative h-48 w-full shrink-0 overflow-hidden rounded-xl sm:h-32 sm:w-48">
                  <Image
                    src={event.image}
                    alt={event.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 200px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="font-display text-xl font-semibold text-purple-deep">
                    {event.name}
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink/60">
                    <span className="flex items-center gap-1.5">
                      <Icon name="calendar" className="h-4 w-4 text-purple-bright" />
                      {formatDate(event.date)}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="clock" className="h-4 w-4 text-purple-bright" />
                      {event.time}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Icon name="location" className="h-4 w-4 text-purple-bright" />
                      {event.location}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {event.description}
                  </p>
                </div>
                <LinkButton href="/contact" variant="outline" className="shrink-0 !text-purple-bright !border-purple-bright/50 hover:!bg-purple-bright hover:!text-white">
                  Register
                </LinkButton>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
