"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, Tag, User } from "lucide-react";
import { LayoutIcons } from "./icons";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/src/shared/components/shadcn/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/src/shared/components/shadcn/select";
import { Calendar } from "@/src/shared/components/shadcn/calendar";
import { Popover } from "@base-ui/react/popover";

const NAV_LINKS = [
  { label: "HOME", href: "/" },
  { label: "ROOMS & SUITES", href: "/rooms&suites" },
  { label: "DINING", href: "/dining" },
  { label: "MEETINGS & EVENTS", href: "/meetings&events" },
  { label: "WEDDINGS & CELEBRATIONS", href: "/weddings&celebrations" },
  { label: "HOTEL INFORMATION", href: "/hotel-information" },
  { label: "PARKING & TRANSPORTATION", href: "/parking&transportation" },
  { label: "HOTEL POLICIES", href: "/hotel-policies" },
  { label: "GALLERY", href: "/gallery" },
  { label: "REVIEWS", href: "/reviews" },
  { label: "FAQs", href: "/faqs" },
  { label: "SPA & WELLNESS", href: "/spa&wellness" },
  { label: "ABOUT LUCY HOTEL", href: "/about" },
];

const GUEST_OPTIONS = [
  "1 Room, 1 Guest",
  "1 Room, 2 Guests",
  "1 Room, 3 Guests",
  "2 Rooms, 2 Guests",
  "2 Rooms, 4 Guests",
  "3 Rooms, 6 Guests",
];

const RATE_OPTIONS = ["Best Available", "Corporate", "Government", "Member"];

/* ---------- date helpers (local time, no timezone shifts) ---------- */

const toISO = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;

const addDays = (iso: string, days: number) => {
  const d = new Date(`${iso}T00:00:00`);
  d.setDate(d.getDate() + days);
  return toISO(d);
};

// "Sun, Dec 20, 2026"
const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });

const fieldClass =
  "relative flex h-10 items-center gap-3 border border-gray-400 bg-white px-3 text-sm text-foreground";
const labelClass = "mb-1.5 block text-xs font-semibold text-primary";

export default function NavbarComponent() {
  const [open, setOpen] = useState(false);

  // Booking form
  const [bookOpen, setBookOpen] = useState(false);
  const [activeCalendar, setActiveCalendar] = useState<
    "checkIn" | "checkOut" | null
  >(null);
  const [today, setToday] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(GUEST_OPTIONS[0]);
  const [rate, setRate] = useState("");
  const [accessible, setAccessible] = useState(false);
  const [usePoints, setUsePoints] = useState(false);

  useEffect(() => {
    const currentDate = toISO(new Date());
    setToday(currentDate);
    setCheckIn(currentDate);
    setCheckOut(addDays(currentDate, 1));
  }, []);

  const onCheckInChange = (value: string) => {
    if (!value) return;
    setCheckIn(value);
    // keep checkout after check-in
    if (checkOut <= value) setCheckOut(addDays(value, 1));
  };

  const onCheckOutChange = (value: string) => {
    if (value && value > checkIn) setCheckOut(value);
  };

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
          <Dialog open={bookOpen} onOpenChange={setBookOpen}>
            <DialogTrigger
              className="cursor-pointer bg-white px-6 py-2 text-xs font-semibold uppercase tracking-widest text-[#1f1750]"
            >
              Book
            </DialogTrigger>

            <DialogContent className="inset-x-0 top-auto bottom-0 left-auto max-h-[90dvh] w-full translate-x-0 translate-y-0 gap-0 overflow-y-auto rounded-t-2xl bg-white p-4 sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-full sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-none sm:max-w-7xl sm:p-6 md:p-11">
              <DialogHeader className="text-left">
                <DialogTitle className="font-heading text-xl font-semibold tracking-wide text-primary">
                  Select Dates and Guests
                </DialogTitle>
                <DialogDescription className="sr-only">
                  Choose your dates, rooms and guests to book a stay at Lucy
                  Hotel Dessie.
                </DialogDescription>
              </DialogHeader>

              <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2 md:grid-cols-[repeat(4,minmax(0,1fr))_minmax(0,1.3fr)]">
                {/* Check-in */}
                <div>
                  <span className={labelClass}>Check-In date</span>
                  <Popover.Root
                    open={activeCalendar === "checkIn"}
                    onOpenChange={(isOpen) =>
                      setActiveCalendar(isOpen ? "checkIn" : null)
                    }
                  >
                    <Popover.Trigger
                      render={
                        <button
                          type="button"
                          aria-label="Choose check-in date"
                          className={`${fieldClass} w-full cursor-pointer text-left`}
                        />
                      }
                    >
                      <CalendarDays className="size-5 shrink-0 text-gray-600" />
                      <span className="min-w-0 flex-1 truncate">
                        {checkIn ? formatDate(checkIn) : "Select date"}
                      </span>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Positioner
                        side="bottom"
                        align="start"
                        sideOffset={4}
                        className="z-[70]"
                      >
                        <Popover.Popup className="max-h-[min(80dvh,32rem)] max-w-[calc(100vw-2rem)] overflow-auto border border-gray-300 bg-white shadow-lg">
                          <Calendar
                            mode="single"
                            selected={
                              checkIn
                                ? new Date(`${checkIn}T00:00:00`)
                                : undefined
                            }
                            disabled={{
                              before: today
                                ? new Date(`${today}T00:00:00`)
                                : new Date(0),
                            }}
                            onSelect={(date) => {
                              if (!date) return;
                              onCheckInChange(toISO(date));
                              setActiveCalendar(null);
                            }}
                          />
                        </Popover.Popup>
                      </Popover.Positioner>
                    </Popover.Portal>
                  </Popover.Root>
                </div>

                {/* Checkout */}
                <div>
                  <span className={labelClass}>Checkout date</span>
                  <Popover.Root
                    open={activeCalendar === "checkOut"}
                    onOpenChange={(isOpen) =>
                      setActiveCalendar(isOpen ? "checkOut" : null)
                    }
                  >
                    <Popover.Trigger
                      render={
                        <button
                          type="button"
                          aria-label="Choose checkout date"
                          className={`${fieldClass} w-full cursor-pointer text-left`}
                        />
                      }
                    >
                      <CalendarDays className="size-5 shrink-0 text-gray-600" />
                      <span className="min-w-0 flex-1 truncate">
                        {checkOut ? formatDate(checkOut) : "Select date"}
                      </span>
                    </Popover.Trigger>
                    <Popover.Portal>
                      <Popover.Positioner
                        side="bottom"
                        align="start"
                        sideOffset={4}
                        className="z-[70]"
                      >
                        <Popover.Popup className="max-h-[min(80dvh,32rem)] max-w-[calc(100vw-2rem)] overflow-auto border border-gray-300 bg-white shadow-lg">
                          <Calendar
                            mode="single"
                            selected={
                              checkOut
                                ? new Date(`${checkOut}T00:00:00`)
                                : undefined
                            }
                            disabled={{
                              before: new Date(
                                `${addDays(checkIn || today, 1)}T00:00:00`,
                              ),
                            }}
                            onSelect={(date) => {
                              if (!date) return;
                              onCheckOutChange(toISO(date));
                              setActiveCalendar(null);
                            }}
                          />
                        </Popover.Popup>
                      </Popover.Positioner>
                    </Popover.Portal>
                  </Popover.Root>
                </div>

                {/* Rooms & Guests */}
                <div>
                  <span className={labelClass}>Rooms &amp; Guests</span>
                  <Select
                    value={guests}
                    onValueChange={(value) =>
                      setGuests(value ?? GUEST_OPTIONS[0])
                    }
                  >
                    <SelectTrigger
                      aria-label="Rooms and guests"
                      className="!h-10 !w-full !cursor-pointer !rounded-none !border-gray-400 !bg-white !px-3 !py-0 text-sm shadow-none focus-visible:ring-0"
                    >
                      <User className="size-5 shrink-0 text-gray-600" />
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent
                      side="bottom"
                      align="start"
                      alignItemWithTrigger={false}
                      className="!w-(--anchor-width) min-w-0 rounded-none"
                    >
                      {GUEST_OPTIONS.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                          className="rounded-none"
                        >
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-gray-700">
                    <input
                      type="checkbox"
                      checked={accessible}
                      onChange={(e) => setAccessible(e.target.checked)}
                      className="size-4 accent-primary"
                    />
                    Accessible Room
                  </label>
                </div>

                {/* Special Rates */}
                <div>
                  <span className={labelClass}>Special Rates</span>
                  <Select
                    value={rate || null}
                    onValueChange={(value) => setRate(value ?? "")}
                  >
                    <SelectTrigger
                      aria-label="Special rates"
                      className="!h-10 !w-full !cursor-pointer !rounded-none !border-gray-400 !bg-white !px-3 !py-0 text-sm shadow-none focus-visible:ring-0"
                    >
                      <Tag className="size-5 shrink-0 text-gray-600" />
                      <SelectValue placeholder="Select Rate" />
                    </SelectTrigger>
                    <SelectContent
                      side="bottom"
                      align="start"
                      alignItemWithTrigger={false}
                      className="!w-(--anchor-width) min-w-0 rounded-none"
                    >
                      {RATE_OPTIONS.map((option) => (
                        <SelectItem
                          key={option}
                          value={option}
                          className="rounded-none"
                        >
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <label className="mt-2 flex cursor-pointer items-center gap-2 text-xs text-gray-700">
                    <input
                      type="checkbox"
                      checked={usePoints}
                      onChange={(e) => setUsePoints(e.target.checked)}
                      className="size-4 accent-primary"
                    />
                    Use Points
                  </label>
                </div>

                {/* Book now */}
                <div className="sm:col-span-2 md:col-span-1">
                  {/* spacer so the button lines up with the fields */}
                  <span aria-hidden className={`${labelClass} hidden md:block`}>
                    &nbsp;
                  </span>
                  <button
                    type="button"
                    disabled
                    className="flex h-10 w-full cursor-not-allowed items-center justify-center bg-primary px-4 text-sm font-medium uppercase tracking-widest text-white"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        className={`fixed inset-0 z-40 bg-primary pt-14 text-white transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        <nav className="flex h-full flex-col justify-between overflow-y-auto">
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
