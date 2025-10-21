const defaultEmbedUrl =
  process.env.MAPS_EMBED_URL ||
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.944297013216!2d-122.41941518468144!3d37.77492967975969!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAcme%20Auto!5e0!3m2!1sen!2sus!4v1700000000000";

export default function HoursMap() {
  return (
    <section id="hours" aria-labelledby="hours-heading" className="mx-auto max-w-6xl px-6 lg:px-8">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="space-y-6">
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Visit Us</p>
          <h2 id="hours-heading" className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Stop by the showroom
          </h2>
          <p className="text-base text-slate-600">
            We&apos;re centrally located with plenty of on-site parking. Walk-ins are always welcome,
            or book an appointment for a tailored consultation.
          </p>
          <dl className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">Sales Hours</dt>
              <dd className="mt-2 space-y-1 text-sm text-slate-700">
                <p>Monday – Saturday: 9:00 am – 7:00 pm</p>
                <p>Sunday: 11:00 am – 5:00 pm</p>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">Address</dt>
              <dd className="mt-2 text-sm text-slate-700">
                {process.env.ADDRESS || "1234 Elm Street, Springfield, USA"}
              </dd>
            </div>
          </dl>
          <a
            href="tel:+15555555555"
            className="inline-flex w-fit items-center justify-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-light"
          >
            Call Sales: (555) 555-5555
          </a>
        </div>
        <div className="overflow-hidden rounded-3xl shadow-lg">
          <iframe
            src={defaultEmbedUrl}
            title="Acme Auto location"
            width="100%"
            height="400"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
