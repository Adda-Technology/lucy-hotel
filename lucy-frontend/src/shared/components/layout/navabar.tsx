"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LayoutIcons } from "./icons";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Doctors", href: "/doctors" },
  { label: "Gallery", href: "/gallery" },
  { label: "FAQs", href: "/faqs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function NavbarComponent() {
  const [open, setOpen] = useState(false);

  // Lock page scroll while the menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 h-14 bg-primary text-white">
        <div className="relative mx-auto flex h-full items-center justify-between px-6">
          {/* Left: toggle + name */}
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="flex items-center gap-4 cursor-pointer"
          >
            {open ? (
              <LayoutIcons.Close size={28} />
            ) : (
              <LayoutIcons.Menu size={28} />
            )}
            <span className="hidden text-sm font-medium uppercase tracking-widest sm:block">
              LUCY HOTEL DESSIE
            </span>
          </button>

          {/* Center: logo */}
          <div className="flex items-center gap-2">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className=""
              aria-label="Home"
            >
              <LayoutIcons.Logo size={40} />
            </Link>
            <span className="hidden text-sm font-medium uppercase tracking-widest sm:block">
              LUCY HOTEL DESSIE
            </span>
          </div>

          {/* Right: book */}
          <Link
            href="/book"
            onClick={() => setOpen(false)}
            className="bg-white px-6 py-2 text-xs font-semibold uppercase tracking-widest text-[#1f1750] transition hover:bg-gray-200"
          >
            Book
          </Link>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-primary pt-14 text-white transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex h-full flex-col justify-between">
          <ul className="space-y-6 px-6 py-10 sm:px-22">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium uppercase tracking-widest transition hover:text-white/70 hover:underline"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Bottom info strip (optional, like the Hyatt one) */}
          <div className="bg-white text-primary px-6 py-5 sm:px-22">
            <p className="text-sm font-semibold uppercase tracking-wider">
              LUCY HOTEL
            </p>
            <p className="mt-1 text-sm">Menafesha, Dessie, Ethiopia</p>
          </div>
        </nav>
      </div>
    </>
  );
}
