"use client";

import { useState } from "react";

const roles = [
  {
    title: "Frontend Engineering Intern",
    company: "KaziCloud Technologies",
    type: "Internship",
    location: "Nairobi / Hybrid",
    stipend: "Paid Stipend",
    deadline: "Closes Dec 20",
    skills: ["React", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Campus Innovation Fellow",
    company: "Savanna Ventures",
    type: "Fellowship",
    location: "Remote",
    stipend: "Grant + Mentorship",
    deadline: "Closes Jan 5",
    skills: ["Product Strategy", "User Research", "Pitching"],
  },
  {
    title: "Junior Data & Policy Researcher",
    company: "CivicTech East Africa",
    type: "Part-Time",
    location: "Nairobi",
    stipend: "Paid Hourly",
    deadline: "Closes Dec 18",
    skills: ["Python", "SQL", "Data Visualization"],
  },
  {
    title: "UI/UX Design Intern",
    company: "Studio Bora",
    type: "Internship",
    location: "Hybrid",
    stipend: "Paid Stipend",
    deadline: "Closes Dec 28",
    skills: ["Figma", "Prototyping", "Design Systems"],
  },
];

const categories = ["All", "Internship", "Fellowship", "Part-Time"];

export default function OpportunitiesPage() {
  const [selected, setSelected] = useState("All");

  const filtered = selected === "All" ? roles : roles.filter((r) => r.type === selected);

  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-slate-900">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-block rounded-full bg-emerald-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Opportunities Board
          </span>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Roles built for student schedules.</h1>
          <p className="mt-2 text-base text-slate-600">
            Vetted internships, fellowships, and flexible part-time roles with transparent pay.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelected(cat)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                selected === cat
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filtered.map((role) => (
          <div
            key={role.title}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:border-indigo-300 hover:shadow-md"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                  {role.type}
                </span>
                <span className="text-xs font-medium text-slate-500">{role.deadline}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold">{role.title}</h2>
              <p className="text-sm font-medium text-slate-600">
                {role.company} &bull; {role.location}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {role.skills.map((skill) => (
                  <span key={skill} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
              <span className="text-xs font-semibold text-emerald-700">{role.stipend}</span>
              <button className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-600">
                Apply Now &rarr;
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
