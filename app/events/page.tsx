"use client";

import { useState } from "react";

const upcomingEvents = [
  {
    id: "evt-1",
    date: "DEC 14",
    time: "2:00 PM – 5:00 PM",
    title: "Build & Deploy Your First Next.js App",
    location: "Engineering Innovation Hub, Room 204",
    category: "Hands-On Workshop",
    spots: "18 spots left",
  },
  {
    id: "evt-2",
    date: "DEC 19",
    time: "5:30 PM – 8:00 PM",
    title: "Student Founders & Builders Mixer",
    location: "Main Campus Courtyard",
    category: "Networking",
    spots: "42 spots left",
  },
  {
    id: "evt-3",
    date: "JAN 10",
    time: "10:00 AM – 4:00 PM",
    title: "2027 Internship Portfolio Teardown Clinic",
    location: "Online (Live Zoom + Discord)",
    category: "Career Clinic",
    spots: "Open Registration",
  },
];

export default function EventsPage() {
  const [rsvped, setRsvped] = useState<Record<string, boolean>>({});

  const toggleRsvp = (id: string) => {
    setRsvped((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-slate-900">
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-purple-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-purple-700">
          Campus &amp; Virtual Events
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Show up, build together, get connected.</h1>
        <p className="mt-3 text-base text-slate-600">
          Workshops, portfolio clinics, and founder mixers happening across campuses.
        </p>
      </div>

      <div className="mt-12 space-y-5">
        {upcomingEvents.map((event) => {
          const isGoing = !!rsvped[event.id];
          return (
            <div
              key={event.id}
              className="flex flex-col justify-between gap-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-5">
                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-indigo-600 text-white">
                  <span className="text-xs font-bold tracking-wider">{event.date.split(" ")[0]}</span>
                  <span className="text-xl font-extrabold leading-none">{event.date.split(" ")[1]}</span>
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                      {event.category}
                    </span>
                    <span className="text-xs font-medium text-emerald-700">{event.spots}</span>
                  </div>
                  <h2 className="mt-1.5 text-lg font-bold">{event.title}</h2>
                  <p className="mt-1 text-xs text-slate-500">
                    {event.time} &bull; {event.location}
                  </p>
                </div>
              </div>

              <button
                onClick={() => toggleRsvp(event.id)}
                className={`shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold transition ${
                  isGoing
                    ? "bg-emerald-600 text-white"
                    : "bg-slate-900 text-white hover:bg-indigo-600"
                }`}
              >
                {isGoing ? "✓ Spot Reserved" : "RSVP Free"}
              </button>
            </div>
          );
        })}
      </div>
    </main>
  );
}
