"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { LinkButton } from "./Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/sermons", label: "Sermons" },
  { href: "/ministries-events", label: "Ministries" },
  { href: "/ministries-events#events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-gold/20 bg-purple-deep/95 backdrop-blur supports-[backdrop-filter]:bg-purple-deep/90">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <Image src="/logo.png" alt="The Faithfuls Church logo" width={40} height={40} className="h-9 w-9 shrink-0 object-contain" />
          <span className="font-display text-lg leading-tight text-white sm:text-xl">
            The Faithfuls Church
            <span className="block text-[0.65rem] font-body font-semibold uppercase tracking-[0.2em] text-gold">
              Worldwide
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const active =
              pathname === link.href.split("#")[0] && !link.href.includes("#");
            return (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium tracking-wide transition-colors hover:text-gold ${
                  active ? "text-gold" : "text-white/85"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="hidden lg:block">
          <LinkButton href="/give" variant="gold">
            Give Now
          </LinkButton>
        </div>

        <button
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2.5 5H17.5M2.5 10H17.5M2.5 15H17.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <div className="border-t border-gold/20 bg-purple-deep px-4 pb-6 pt-2 lg:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 text-base font-medium text-white/90 hover:bg-white/5 hover:text-gold"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <LinkButton href="/give" variant="gold" className="mt-4 w-full">
            Give Now
          </LinkButton>
        </div>
      )}
    </header>
  );
}
