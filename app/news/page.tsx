export const metadata = {
  title: "News & Updates",
};

const news = [
  {
    date: "Feb 28, 2026",
    tag: "Product",
    title: "CDF Launches Real-Time Dashboard v3",
    excerpt:
      "Our biggest update yet brings live data streaming, custom widgets, and a redesigned interface to help teams stay on top of their metrics.",
  },
  {
    date: "Feb 14, 2026",
    tag: "Partnership",
    title: "CDF Partners with DataStream Inc.",
    excerpt:
      "We're excited to announce a strategic partnership with DataStream Inc. to deliver deeper integrations across enterprise data pipelines.",
  },
  {
    date: "Jan 30, 2026",
    tag: "Company",
    title: "CDF Reaches 150 Global Clients",
    excerpt:
      "A major milestone — CDF now serves over 150 clients across 30 countries, processing billions of analytics events every month.",
  },
  {
    date: "Jan 10, 2026",
    tag: "Engineering",
    title: "How We Achieved 99.9% Uptime in 2025",
    excerpt:
      "A behind-the-scenes look at the infrastructure decisions and on-call practices that kept CDF running reliably all year.",
  },
  {
    date: "Dec 5, 2025",
    tag: "Product",
    title: "Introducing Smart Alerts",
    excerpt:
      "Smart Alerts uses machine learning to notify your team only when something truly unusual happens — cutting through the noise.",
  },
  {
    date: "Nov 20, 2025",
    tag: "Community",
    title: "CDF at Analytics Summit 2025",
    excerpt:
      "Recap of our talks, demos, and conversations from this year's Analytics Summit in San Francisco.",
  },
];

const tagStyles: Record<string, string> = {
  Product:     "bg-indigo-100 text-indigo-700",
  Partnership: "bg-violet-100 text-violet-700",
  Company:     "bg-emerald-100 text-emerald-700",
  Engineering: "bg-orange-100 text-orange-700",
  Community:   "bg-sky-100 text-sky-700",
};

export default function NewsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">

      {/* Header */}
      <div className="mb-12">
        <span className="inline-block rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-600">
          Latest Updates
        </span>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">News</h1>
        <p className="mt-2 text-lg text-slate-500">The latest updates from CDF.</p>
      </div>

      {/* Cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {news.map(({ date, tag, title, excerpt }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${tagStyles[tag] ?? "bg-slate-100 text-slate-600"}`}
              >
                {tag}
              </span>
              <span className="text-xs text-slate-400">{date}</span>
            </div>
            <h2 className="mb-2 text-base font-semibold text-slate-800">{title}</h2>
            <p className="text-sm leading-relaxed text-slate-500">{excerpt}</p>
          </article>
        ))}
      </div>

    </main>
  );
}
