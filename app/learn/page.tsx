const tracks = [
  {
    title: "Full-Stack Web with Next.js & TypeScript",
    level: "Beginner Friendly",
    modules: "6 Modules • 4 hrs",
    description: "Build and deploy your first dynamic web application from scratch, complete with routing, components, and APIs.",
    outcome: "Ship a live portfolio project",
    accent: "bg-indigo-600",
  },
  {
    title: "Portfolio & GitHub That Get Callbacks",
    level: "All Levels",
    modules: "4 Modules • 2 hrs",
    description: "Turn class assignments into compelling case studies and structure repositories that recruiters actually read.",
    outcome: "Recruiter-ready GitHub & CV",
    accent: "bg-emerald-600",
  },
  {
    title: "Data Storytelling with Python & SQL",
    level: "Intermediate",
    modules: "5 Modules • 3.5 hrs",
    description: "Clean messy real-world datasets, run exploratory analysis, and present clear visual insights.",
    outcome: "Published data analysis report",
    accent: "bg-amber-600",
  },
  {
    title: "Technical & Behavioral Interview Prep",
    level: "Career Sprint",
    modules: "5 Modules • 3 hrs",
    description: "Frameworks for breaking down unfamiliar problems out loud and answering behavioral questions with real proof.",
    outcome: "Mock interview scorecard",
    accent: "bg-violet-600",
  },
];

export default function LearnPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-slate-900">
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-700">
          Learning Hub
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">Practical tracks, zero fluff.</h1>
        <p className="mt-3 text-base text-slate-600">
          Self-paced guides designed around real deliverables you can add to your portfolio this weekend.
        </p>
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-2">
        {tracks.map((track) => (
          <div
            key={track.title}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
          >
            <div className={`h-2 w-full ${track.accent}`} />
            <div className="p-7">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">{track.level}</span>
                <span className="text-slate-500">{track.modules}</span>
              </div>

              <h2 className="mt-4 text-xl font-bold">{track.title}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{track.description}</p>

              <div className="mt-6 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Deliverable</p>
                  <p className="text-xs font-bold text-slate-800">{track.outcome}</p>
                </div>
                <button className="rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-indigo-700">
                  Start Track
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
