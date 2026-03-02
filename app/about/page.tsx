export const metadata = {
  title: "About Us | CDF",
};

const team = [
  { name: "Sarah Johnson", role: "Chief Executive Officer" },
  { name: "Mark Lee", role: "Head of Analytics" },
  { name: "Priya Nair", role: "Lead Engineer" },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <section className="mb-16">
        <h1 className="mb-4 text-4xl font-bold text-gray-900">About Us</h1>
        <p className="max-w-2xl text-lg text-gray-600">
          CDF is dedicated to making data-driven decisions accessible to every
          organization. We build tools that turn raw analytics into clear,
          actionable insights.
        </p>
      </section>

      <section className="mb-16 grid gap-8 sm:grid-cols-3">
        {[
          { stat: "2018", label: "Founded" },
          { stat: "150+", label: "Clients worldwide" },
          { stat: "99.9%", label: "Uptime SLA" },
        ].map(({ stat, label }) => (
          <div key={label} className="rounded-2xl bg-gray-50 p-8 text-center">
            <p className="text-4xl font-bold text-gray-900">{stat}</p>
            <p className="mt-1 text-sm text-gray-500">{label}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="mb-8 text-2xl font-semibold text-gray-900">Our Team</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {team.map(({ name, role }) => (
            <div
              key={name}
              className="rounded-2xl border border-gray-200 p-6"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-gray-900 text-lg font-bold text-white">
                {name[0]}
              </div>
              <p className="font-semibold text-gray-900">{name}</p>
              <p className="text-sm text-gray-500">{role}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
