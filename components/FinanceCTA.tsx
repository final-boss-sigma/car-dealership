export default function FinanceCTA() {
  return (
    <section
      id="financing"
      aria-labelledby="financing-heading"
      className="mx-auto max-w-6xl rounded-3xl bg-slate-900 px-6 py-16 text-white lg:px-8"
    >
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <h2 id="financing-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Flexible financing designed around you
          </h2>
          <p className="text-base text-white/80">
            Our specialists help secure competitive rates with transparent payment plans. Submit
            a pre-approval in minutes and hit the road with confidence.
          </p>
          <ul className="space-y-2 text-sm text-white/70">
            <li>• Partnerships with leading local and national lenders</li>
            <li>• Personalized terms for every credit profile</li>
            <li>• Extended protection plans and GAP coverage available</li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-white/10 p-6">
          <h3 className="text-lg font-semibold">Fast-track your approval</h3>
          <p className="text-sm text-white/80">
            Complete our financing application and receive a tailored quote within one business day.
          </p>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
          >
            Start Application
          </a>
        </div>
      </div>
    </section>
  );
}
