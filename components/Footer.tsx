import Link from "next/link";

async function CurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-white">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
              C
            </span>
            CONNECT
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            Your connection to what comes next. Built for university students seeking internships, peer stories, hands-on skill tracks, and campus events.
          </p>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Platform</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/opportunities" className="hover:text-white">Opportunities</Link></li>
            <li><Link href="/stories" className="hover:text-white">Student Stories</Link></li>
            <li><Link href="/learn" className="hover:text-white">Learning Hub</Link></li>
            <li><Link href="/events" className="hover:text-white">Campus Events</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white">Community</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/about" className="hover:text-white">Our Mission</Link></li>
            <li><Link href="/stories" className="hover:text-white">Submit a Story</Link></li>
            <li><Link href="/events" className="hover:text-white">Host a Workshop</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800/80 py-6 text-center text-xs text-slate-500">
        &copy; <CurrentYear /> CONNECT Student Network. All rights reserved.
      </div>
    </footer>
  );
}
