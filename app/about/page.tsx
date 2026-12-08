import Link from "next/link";

const stats = [
  { label: "Active Students", value: "12,400+" },
  { label: "Partner Organizations", value: "180+" },
  { label: "Internships Landed", value: "3,200+" },
  { label: "Campus Chapters", value: "24" },
];

const values = [
  {
    title: "Access Over Pedigree",
    description: "We surface paid internships, fellowships, and research roles based on curiosity and grit—not who you already know.",
    tag: "01",
  },
  {
    title: "Peer-Led Playbooks",
    description: "Real breakdowns from students who sat in your lecture halls and figured out how to break into tech, design, policy, and startups.",
    tag: "02",
  },
  {
    title: "Actionable Momentum",
    description: "Every guide, workshop, and event ends with a tangible artifact—a shipped project, a reviewed portfolio, or a warm intro.",
    tag: "03",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-white text-slate-900">
      <section className="mx-auto max-w-6xl px-6 py-20">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
          About CONNECT
        </span>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
          Bridging the gap between lecture halls and what comes next.
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
          University gives you theory; CONNECT gives you direction. We bring together curated opportunities, honest student stories, practical learning tracks, and high-signal campus events in one place.
        </p>

        <div className="mt-14 grid grid-cols-2 gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-8 sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-extrabold text-indigo-600">{stat.value}</p>
              <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-slate-200 bg-slate-50/70 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-2xl font-bold tracking-tight">What We Stand For</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
                <span className="text-sm font-bold text-indigo-600">{item.tag}</span>
                <h3 className="mt-3 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-indigo-600 p-8 text-white">
            <div>
              <h3 className="text-xl font-bold">Ready to make your next move?</h3>
              <p className="mt-1 text-sm text-indigo-100">Browse open student roles or RSVP for this week&apos;s campus sessions.</p>
            </div>
            <Link
              href="/opportunities"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-indigo-700 transition hover:bg-indigo-50"
            >
              View Opportunities
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
