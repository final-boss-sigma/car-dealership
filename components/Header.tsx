'use client';

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Inventory", href: "#inventory" },
  { label: "Financing", href: "#financing" },
  { label: "Trade-In", href: "#trade-in" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Visit Us", href: "#hours" },
  { label: "Contact", href: "#contact" }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="text-xl font-semibold text-slate-900">
          Acme Auto
        </Link>
        <button
          type="button"
          className="inline-flex items-center justify-center rounded-md p-2 text-slate-700 transition hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-controls="primary-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className="sr-only">Open menu</span>
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
          >
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            )}
          </svg>
        </button>
        <nav className="hidden gap-8 text-sm font-medium text-slate-700 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-2 py-1 transition hover:text-brand-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-light focus-visible:ring-offset-2"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {isOpen ? (
        <nav
          id="primary-navigation"
          className="border-t border-slate-200 bg-white px-6 pb-6 pt-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <ul className="space-y-2 text-base text-slate-800">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-3 py-2 hover:bg-slate-100"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
