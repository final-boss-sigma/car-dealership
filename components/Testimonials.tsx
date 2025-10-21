const testimonials = [
  {
    name: "Jordan M.",
    role: "Repeat Customer",
    quote:
      "Acme Auto made upgrading to my new SUV seamless. The financing was transparent and the delivery happened the same day."
  },
  {
    name: "Priya S.",
    role: "First-time Buyer",
    quote:
      "I loved the upfront pricing and the virtual walk-through. The team answered every question without any pressure."
  },
  {
    name: "Derrick L.",
    role: "Trade-in Client",
    quote:
      "They gave me the best trade value in town and handled the paperwork end-to-end. Couldn&apos;t be happier with my new sedan."
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="mx-auto max-w-6xl px-6 lg:px-8">
      <div className="space-y-4">
        <p className="text-sm font-semibold uppercase tracking-wide text-brand">Testimonials</p>
        <h2 id="testimonials-heading" className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Customers who love the drive
        </h2>
        <p className="max-w-3xl text-base text-slate-600">
          We measure success by the confidence our drivers feel on the road. Here&apos;s what recent
          visitors had to say about their Acme Auto experience.
        </p>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {testimonials.map((testimonial) => (
          <figure key={testimonial.name} className="flex h-full flex-col justify-between rounded-2xl bg-white p-6 shadow-sm">
            <blockquote className="text-base text-slate-700">
              <span aria-hidden="true" className="mr-2 text-3xl text-brand">
                “
              </span>
              {testimonial.quote}
            </blockquote>
            <figcaption className="mt-4 text-sm font-medium text-slate-900">
              {testimonial.name}
              <span className="block text-xs font-normal uppercase tracking-wide text-slate-500">
                {testimonial.role}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
