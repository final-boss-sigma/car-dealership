import ContactForm from "@/components/ContactForm";
import FeaturedVehicles from "@/components/FeaturedVehicles";
import FinanceCTA from "@/components/FinanceCTA";
import Hero from "@/components/Hero";
import HoursMap from "@/components/HoursMap";
import Testimonials from "@/components/Testimonials";
import TradeInCTA from "@/components/TradeInCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="space-y-16 bg-white py-16 sm:space-y-24 sm:py-24">
        <FeaturedVehicles />
        <FinanceCTA />
        <TradeInCTA />
        <Testimonials />
        <HoursMap />
        <section id="contact" className="bg-slate-900 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 lg:px-8">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div className="space-y-6 text-slate-100">
                <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Ready to make a move?
                </h2>
                <p className="text-lg leading-relaxed text-slate-300">
                  Reach out to our specialists for a personalized consultation.
                  Whether you&apos;re interested in a test drive, financing, or
                  trading in your current vehicle, the Acme Auto team is here to help.
                </p>
                <dl className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <dt className="text-sm uppercase tracking-wide text-slate-400">
                      Sales Hours
                    </dt>
                    <dd className="mt-1 text-base text-slate-200">
                      Mon–Sat: 9am – 7pm
                      <br />
                      Sun: 11am – 5pm
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm uppercase tracking-wide text-slate-400">
                      Visit Us
                    </dt>
                    <dd className="mt-1 text-base text-slate-200">
                      {process.env.ADDRESS || "1234 Elm Street, Springfield, USA"}
                    </dd>
                  </div>
                </dl>
              </div>
              <ContactForm />
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
