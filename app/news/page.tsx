export const metadata = {
  title: "News | CDF",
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

const tagColors: Record<string, string> = {
  Product: "bg-blue-100 text-blue-700",
  Partnership: "bg-purple-100 text-purple-700",
  Company: "bg-green-100 text-green-700",
  Engineering: "bg-orange-100 text-orange-700",
  Community: "bg-pink-100 text-pink-700",
};

export default function NewsPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-bold text-gray-900">News</h1>
      <p className="mb-12 text-lg text-gray-500">
        The latest updates from CDF.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {news.map(({ date, tag, title, excerpt }) => (
          <article
            key={title}
            className="flex flex-col rounded-2xl border border-gray-200 p-6 transition-shadow hover:shadow-md"
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${tagColors[tag] ?? "bg-gray-100 text-gray-600"}`}
              >
                {tag}
              </span>
              <span className="text-xs text-gray-400">{date}</span>
            </div>
            <h2 className="mb-2 text-base font-semibold text-gray-900">
              {title}
            </h2>
            <p className="text-sm leading-relaxed text-gray-500">{excerpt}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
