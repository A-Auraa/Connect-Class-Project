import Link from "next/link";

export default function Navbar() {
  return (
    <nav>
      <Link href="/">CONNECT</Link>

      <div>
        <Link href="/">Home</Link>
        <Link href="/opportunities">Opportunities</Link>
        <Link href="/stories">Stories</Link>
        <Link href="/learn">Learn</Link>
        <Link href="/events">Events</Link>
        <Link href="/about">About</Link>
      </div>
    </nav>
  );
}