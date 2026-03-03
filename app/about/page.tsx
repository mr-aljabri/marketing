export const metadata = {
  title: "About CDF",
};

const stats = [
  { stat: "2018", label: "Founded" },
  { stat: "150+", label: "Clients worldwide" },
  { stat: "99.9%", label: "Uptime SLA" },
];

const team = [
  { name: "Abdulrahman Aljabri", role: "Chief Executive Officer" },
  { name: "Rakan Aljabri", role: "Head of Analytics" },
  { name: "Lama Aljabri", role: "Lead Engineer" },
];

const avatarColors = [
  "bg-indigo-500",
  "bg-violet-500",
  "bg-sky-500",
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">

      {/* Hero */}
      <section className="mb-16 rounded-3xl bg-gradient-to-br from-indigo-50 to-violet-50 px-10 py-14">
        <span className="mb-3 inline-block rounded-full bg-indigo-100 px-4 py-1 text-sm font-medium text-indigo-600">
          Our Story
        </span>
        <h1 className="mt-3 text-4xl font-bold text-slate-900">About Us</h1>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">
          Google Analytics Demo is dedicated to making data-driven decisions accessible to every
          organization. We build tools that turn raw analytics into clear,
          actionable insights.
        </p>
      </section>

      {/* Stats */}
      <section className="mb-16 grid gap-6 sm:grid-cols-3">
        {stats.map(({ stat, label }) => (
          <div
            key={label}
            className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
          >
            <p className="text-4xl font-bold text-indigo-600">{stat}</p>
            <p className="mt-2 text-sm font-medium text-slate-500">{label}</p>
          </div>
        ))}
      </section>

      {/* Team */}
      <section>
        <h2 className="mb-8 text-2xl font-semibold text-slate-900">Our Team</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {team.map(({ name, role }, i) => (
            <div
              key={name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
            >
              <div
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-full text-lg font-bold text-white ${avatarColors[i]}`}
              >
                {name[0]}
              </div>
              <p className="font-semibold text-slate-800">{name}</p>
              <p className="mt-1 text-sm text-slate-500">{role}</p>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
}
