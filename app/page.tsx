export const metadata = {
  title: "Google Analytics Demo",
};

export default function Home() {
  return (
    <main className="flex min-h-[calc(100vh-65px)] items-center justify-center px-6">
      <div className="text-center">
        <span className="mb-4 inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-medium text-indigo-600">
          Analytics Platform
        </span>
        <h1 className="mt-4 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Google Analytics Demo
        </h1>
        <p className="mt-6 max-w-xl mx-auto text-lg text-slate-500">
          Explore how to turn raw data into clear, actionable insights for your team.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            id="btn-learn-about-us"
            href="/about"
            className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors"
          >
            Learn about us
          </a>
          <a
            id="btn-read-the-news"
            href="/news"
            className="rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors"
          >
            Read the news
          </a>
        </div>
      </div>
    </main>
  );
}
