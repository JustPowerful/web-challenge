import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black">
      <main className="max-w-3xl w-full py-20 px-8">
        <h1 className="text-4xl font-bold mb-4 text-black dark:text-white">
          Google Ctrl-F Challenge
        </h1>
        <p className="mb-6 text-zinc-700 dark:text-zinc-300">
          A small Next app with intentionally hidden flags and client
          challenges. Pick a difficulty to start.
        </p>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Link className="p-4 rounded border hover:shadow" href="/easy">
            Easy
          </Link>
          <Link className="p-4 rounded border hover:shadow" href="/medium">
            Medium
          </Link>
          <Link className="p-4 rounded border hover:shadow" href="/hard">
            Hard
          </Link>
        </div>

        <section className="mt-8">
          <h2 className="text-2xl font-semibold mb-2">Quick tips</h2>
          <ul className="list-disc pl-6 text-zinc-700 dark:text-zinc-300">
            <li>
              Use DevTools (Elements, Console, Network, Sources) to inspect
              elements, files and scripts.
            </li>
            <li>
              Some flags are in cookies, localStorage, or in static files under{" "}
              <code>/public</code>.
            </li>
            <li>
              Read challenge descriptions on the challenge pages. They include
              small hints.
            </li>
          </ul>
        </section>
      </main>
    </div>
  );
}
