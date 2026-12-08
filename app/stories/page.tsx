const stories = [
  {
    name: "Amina Odhiambo",
    role: "Product Design Intern @ FinTech Lab",
    major: "B.Sc. Computer Science, Year 3",
    readTime: "4 min read",
    quote: "I redesigned two local campus apps in my dorm room before applying. Those two case studies carried every single interview.",
    tag: "Design & Product",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    name: "David Kamau",
    role: "Junior Data Analyst @ GreenGrid",
    major: "Statistics & Economics, Year 4",
    readTime: "5 min read",
    quote: "Cold-emailing founders with a one-page chart analyzing their public dataset worked better than 60 portal applications.",
    tag: "Data & Analytics",
    gradient: "from-emerald-500 to-teal-600",
  },
  {
    name: "Grace Mwangi",
    role: "Undergraduate AI Researcher",
    major: "Electrical Engineering, Year 3",
    readTime: "6 min read",
    quote: "Going to office hours with a specific question about a professor's latest paper turned into a funded summer lab position.",
    tag: "Research",
    gradient: "from-amber-500 to-orange-600",
  },
];

export default function StoriesPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-16 text-slate-900">
      <div className="max-w-2xl">
        <span className="inline-block rounded-full bg-amber-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-amber-700">
          Student Stories
        </span>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">How students like you broke in.</h1>
        <p className="mt-3 text-base text-slate-600">
          Unfiltered paths, portfolio breakdowns, and lessons learned from peers across campuses.
        </p>
      </div>

      {/* Featured Spotlight */}
      <article className="mt-12 overflow-hidden rounded-3xl bg-slate-900 text-white shadow-lg md:grid md:grid-cols-5">
        <div className="flex flex-col justify-between bg-gradient-to-br from-indigo-600 via-violet-600 to-purple-700 p-10 md:col-span-2">
          <span className="w-fit rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            Featured Spotlight
          </span>
          <div className="mt-12">
            <p className="text-2xl font-bold">Brian Njoroge</p>
            <p className="text-sm text-indigo-100">Software Engineering Fellow &bull; Final Year</p>
          </div>
        </div>
        <div className="flex flex-col justify-center p-10 md:col-span-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-indigo-400">From Campus Hackathons to Production</p>
          <h2 className="mt-2 text-2xl font-bold leading-snug">
            &ldquo;Building a campus shuttle tracker with three classmates taught me more than any textbook ever could.&rdquo;
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            Brian shares how shipping a scrappy MVP for students struggling with commuter schedules led directly to three summer internship offers—and the exact GitHub README structure recruiters commented on.
          </p>
          <div className="mt-6 flex items-center gap-4 text-xs text-slate-400">
            <span>7 min read</span>
            <span>&bull;</span>
            <span>Engineering &amp; Open Source</span>
          </div>
        </div>
      </article>

      {/* Story Cards */}
      <section className="mt-12 grid gap-8 md:grid-cols-3">
        {stories.map((story) => (
          <article
            key={story.name}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div>
              <div className={`h-2 w-16 rounded-full bg-gradient-to-r ${story.gradient}`} />
              <span className="mt-5 inline-block text-xs font-semibold text-indigo-600">{story.tag}</span>
              <blockquote className="mt-3 text-base font-semibold leading-relaxed text-slate-900">
                &ldquo;{story.quote}&rdquo;
              </blockquote>
            </div>

            <div className="mt-8 border-t border-slate-100 pt-4">
              <p className="font-bold text-slate-900">{story.name}</p>
              <p className="text-xs font-medium text-indigo-600">{story.role}</p>
              <p className="mt-1 text-xs text-slate-500">
                {story.major} &bull; {story.readTime}
              </p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
