export default function TradeInCTA() {
  return (
    <section
      id="trade-in"
      aria-labelledby="trade-in-heading"
      className="mx-auto max-w-6xl rounded-3xl border border-dashed border-brand/40 bg-brand/5 px-6 py-16 lg:px-8"
    >
      <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <h2 id="trade-in-heading" className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Trade in, trade up
          </h2>
          <p className="text-base text-slate-600">
            Get a real-time appraisal and stack your savings toward a new ride. We accept all makes
            and models with immediate on-site inspections.
          </p>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Instant trade-in estimates powered by market data</li>
            <li>• We handle paperwork and payoff coordination</li>
            <li>• Combine incentives with loyalty rewards for extra savings</li>
          </ul>
        </div>
        <div className="space-y-4 rounded-2xl bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-slate-900">What you&apos;ll need</h3>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>• Vehicle registration & title (or payoff details)</li>
            <li>• Valid ID for all owners listed</li>
            <li>• Maintenance records (recommended)</li>
          </ul>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-light"
          >
            Schedule Appraisal
          </a>
        </div>
      </div>
    </section>
  );
}
