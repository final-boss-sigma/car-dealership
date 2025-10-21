import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-slate-900 text-white"
      aria-labelledby="hero-heading"
    >
      <div className="absolute inset-0 bg-hero-gradient" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-6xl flex-col gap-12 px-6 py-24 sm:gap-16 sm:py-32 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-xl space-y-6">
          <p className="rounded-full bg-white/10 px-3 py-1 text-sm font-medium uppercase tracking-[0.2em] text-white/80 backdrop-blur">
            Acme Auto
          </p>
          <h1 id="hero-heading" className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Find your next car with confidence.
          </h1>
          <p className="text-lg text-white/80">
            Explore a curated selection of high-performance vehicles, transparent pricing,
            and financing options designed around you. Drive home with a buying experience
            that feels effortless.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#inventory"
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:translate-y-0.5 hover:bg-slate-100"
            >
              View Inventory
            </a>
            <a
              href="#financing"
              className="inline-flex items-center justify-center rounded-full border-2 border-white/70 px-6 py-3 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Get Financing
            </a>
          </div>
        </div>
        <div className="relative h-64 w-full flex-1 md:h-80 lg:h-96">
          <Image
            src="https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80"
            alt="Luxury car parked inside an illuminated showroom"
            fill
            className="rounded-3xl object-cover shadow-card"
            priority
          />
        </div>
      </div>
    </section>
  );
}
