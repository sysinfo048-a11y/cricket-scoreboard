"use client";

import Link from "next/link";

const cards = [
  {
    title: "📺 Live Display",
    description: "Open the public live scoreboard.",
    href: "/display",
  },
  {
    title: "📱 Scorer",
    description: "Score the match ball by ball.",
    href: "/scorer",
  },
  {
    title: "⚙️ Admin",
    description: "Manage teams and match settings.",
    href: "/admin",
  },
  {
    title: "🏆 Matches",
    description: "Coming Soon",
    href: "#",
  },
  {
    title: "👥 Teams",
    description: "Coming Soon",
    href: "#",
  },
  {
    title: "📊 Analytics",
    description: "Coming Soon",
    href: "#",
  },
];

export default function Dashboard() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-8 py-12">

        <div className="mb-12">
          <h1 className="text-5xl font-black">
            🏏 Cricket Scoreboard Pro
          </h1>

          <p className="text-slate-400 mt-3 text-lg">
            Welcome to your control dashboard.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card) => (
            <Link
              key={card.title}
              href={card.href}
              className="rounded-3xl border border-cyan-500/20 bg-slate-900/70 backdrop-blur-xl p-8 hover:border-cyan-400 hover:scale-[1.02] transition-all duration-300"
            >
              <h2 className="text-3xl font-bold mb-3">
                {card.title}
              </h2>

              <p className="text-slate-400">
                {card.description}
              </p>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}