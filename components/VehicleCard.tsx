import Image from "next/image";
import type { Vehicle } from "@/lib/vehicles";

type VehicleCardProps = {
  vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-card">
      <div className="relative h-52 w-full">
        <Image
          src={vehicle.image}
          alt={`${vehicle.year} ${vehicle.name}`}
          fill
          sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-6">
        <div className="space-y-2">
          <h3 className="text-xl font-semibold text-slate-900">
            {vehicle.year} {vehicle.name}
          </h3>
          <p className="text-sm uppercase tracking-wide text-slate-500">
            {vehicle.powertrain}
          </p>
          <dl className="flex items-center gap-4 text-sm text-slate-600">
            <div>
              <dt className="sr-only">Price</dt>
              <dd className="font-semibold text-slate-900">{vehicle.price}</dd>
            </div>
            <div className="h-4 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <dt className="sr-only">Mileage</dt>
              <dd>{vehicle.mileage}</dd>
            </div>
          </dl>
        </div>
        <div className="mt-6">
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-full bg-brand px-5 py-2 text-sm font-semibold text-white transition hover:bg-brand-light"
          >
            Schedule a Test Drive
          </a>
        </div>
      </div>
    </article>
  );
}
