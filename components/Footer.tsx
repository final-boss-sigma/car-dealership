import Link from "next/link";

const navLinks = [
  { label: "Inventory", href: "#inventory" },
  { label: "Financing", href: "#financing" },
  { label: "Trade-In", href: "#trade-in" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Visit Us", href: "#hours" },
  { label: "Contact", href: "#contact" }
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-lg font-semibold text-slate-900">Acme Auto</h2>
            <p className="text-sm text-slate-600">
              Driving excellence with a curated selection of new and pre-owned vehicles.
              Visit our showroom or schedule a virtual walk-through today.
            </p>
            <div className="space-y-1 text-sm text-slate-600">
              <p>{process.env.ADDRESS || "1234 Elm Street, Springfield, USA"}</p>
              <p>
                Phone:{" "}
                <a className="font-medium" href="tel:+15555555555">
                  (555) 555-5555
                </a>
              </p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-brand">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Hours
            </h3>
            <ul className="mt-4 space-y-1 text-sm text-slate-600">
              <li>Mon–Sat: 9am – 7pm</li>
              <li>Sun: 11am – 5pm</li>
              <li className="pt-2 text-xs text-slate-500">
                *Holiday hours may vary. Contact us to confirm availability.
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-slate-200 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Acme Auto. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
