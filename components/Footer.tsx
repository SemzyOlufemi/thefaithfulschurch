import Link from "next/link";
import Image from "next/image";
import { churchAddress, churchEmail, churchPhone, serviceTimes, tagline } from "@/lib/data";

const socials = [
  {
    name: "Facebook",
    href: "https://facebook.com/share/g/197ZAE4EV9/?mibextid=wwXIfr",
    path: "M22 12.06C22 6.505 17.523 2 12 2S2 6.505 2 12.06c0 5.02 3.657 9.184 8.438 9.94v-7.03H7.898v-2.91h2.54V9.845c0-2.507 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.631.773-1.631 1.565v1.88h2.777l-.444 2.91h-2.333V22c4.78-.756 8.438-4.92 8.438-9.94Z",
  },
  {
    name: "Instagram",
    href: "https://instagram.com",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069ZM12 0C8.741 0 8.332.014 7.052.072 2.695.272.273 2.69.073 7.052.014 8.332 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.332 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948C23.73 2.7 21.308.273 16.949.073 15.668.014 15.259 0 12 0Zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881Z",
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    path: "M23.5 6.19a3.02 3.02 0 0 0-2.122-2.136C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.378.554A3.02 3.02 0 0 0 .5 6.19 31.6 31.6 0 0 0 0 12a31.6 31.6 0 0 0 .5 5.81 3.02 3.02 0 0 0 2.122 2.136C4.495 20.5 12 20.5 12 20.5s7.505 0 9.378-.554A3.02 3.02 0 0 0 23.5 17.81 31.6 31.6 0 0 0 24 12a31.6 31.6 0 0 0-.5-5.81ZM9.6 15.6V8.4l6.4 3.6-6.4 3.6Z",
  },
  
    {
  name: "TikTok",
  href: "https://www.tiktok.com/@the.faithfuls.chur",
  path: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z",
},
];

export default function Footer() {
  return (
    <footer className="border-t border-gold/20 bg-purple-deep text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.png" alt="The Faithfuls Church logo" width={40} height={40} className="h-9 w-9 shrink-0 object-contain" />
            <span className="font-display text-lg text-white">
              The Faithfuls Church
              <span className="block text-[0.65rem] font-body font-semibold uppercase tracking-[0.2em] text-gold">
                Worldwide
              </span>
            </span>
          </Link>
          <p className="mt-4 max-w-xs text-sm italic leading-relaxed text-white/70">
            {tagline}
          </p>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Visit Us</h3>
          <p className="mt-4 text-sm leading-relaxed text-white/75">{churchAddress}</p>
          <p className="mt-3 text-sm text-white/75">{churchPhone}</p>
          <p className="text-sm text-white/75">{churchEmail}</p>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Service Times</h3>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            {serviceTimes.map((s) => (
              <li key={s.label}>
                <span className="block text-white/90">{s.label}</span>
                <span className="text-white/60">{s.value}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base text-gold">Stay Connected</h3>
          <div className="mt-4 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                aria-label={s.name}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-purple-deep"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
          <Link
            href="/give"
            className="mt-6 inline-block rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-purple-deep transition-colors hover:bg-gold-light"
          >
            Give Now
          </Link>
        </div>
      </div>

      <div className="hairline-gold opacity-40" />
      <div className="mx-auto max-w-7xl px-4 py-6 text-center text-xs text-white/50 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} The Faithfuls Church (Worldwide). All rights reserved.
      </div>
    </footer>
  );
}
