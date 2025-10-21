import VehicleCard from "@/components/VehicleCard";
import { vehicles } from "@/lib/vehicles";

export default function FeaturedVehicles() {
  return (
    <section id="inventory" aria-labelledby="inventory-heading" className="mx-auto max-w-6xl px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-brand">Featured Vehicles</p>
          <h2 id="inventory-heading" className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Hand-picked for every journey
          </h2>
        </div>
        <p className="text-sm text-slate-600 sm:max-w-sm">
          Browse a rotating selection of new arrivals and certified pre-owned models ready for immediate delivery.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {vehicles.map((vehicle) => (
          <VehicleCard key={vehicle.id} vehicle={vehicle} />
        ))}
      </div>
    </section>
  );
}
