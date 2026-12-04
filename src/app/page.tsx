
import Link from "next/link";

const features = [
  {
    icon: "🎮",
    title: "Mini Games",
    description: "Explore games and challenge other players.",
    href: "/games",
  },
  {
    icon: "🏆",
    title: "Leaderboard",
    description: "Discover the top players in our community.",
    href: "/leaderboard",
  },
  {
    icon: "👤",
    title: "Your Account",
    description: "Manage your profile and settings.",
    href: "/dashboard",
  },
  {
    icon: "💰",
    title: "Wallet",
    description: "View your balance and transaction history.",
    href: "/wallet",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <nav className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
        <Link href="/" className="text-2xl font-black">
          GAME<span className="text-blue-600">HUB</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/games">Games</Link>
          <Link href="/leaderboard">Leaderboard</Link>
          <Link
            href="/login"
            className="rounded-xl bg-blue-600 px-5 py-2.5 font-semibold text-white"
          >
            Sign in
          </Link>
        </div>
      </nav>

      <section className="mx-auto max-w-6xl px-8 py-24">
        <div className="max-w-2xl">
          <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
            Welcome to GameHub
          </span>

          <h1 className="mt-8 text-5xl font-black tracking-tight md:text-7xl">
            Your games.
            <br />
            Your community.
            <br />
            <span className="text-blue-600">Your experience.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-500">
            Join the community, explore games and compete with
            players from around the world.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              href="/games"
              className="rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-700"
            >
              Explore games →
            </Link>

            <Link
              href="/register"
              className="rounded-xl border border-slate-200 bg-white px-7 py-4 font-bold hover:bg-slate-100"
            >
              Create account
            </Link>
          </div>
        </div>

        <div className="mt-24 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Link
              key={feature.title}
              href={feature.href}
              className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 text-3xl">{feature.icon}</div>
              <h2 className="text-xl font-bold">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {feature.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-8 py-8 text-center text-sm text-slate-400">
        © 2026 GameHub. All rights reserved.
      </footer>
    </main>
  );
}
