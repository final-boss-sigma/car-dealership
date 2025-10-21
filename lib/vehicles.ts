export type Vehicle = {
  id: string;
  name: string;
  year: number;
  price: string;
  mileage: string;
  powertrain: string;
  image: string;
};

export const vehicles: Vehicle[] = [
  {
    id: "aurora-lx",
    name: "Aurora LX",
    year: 2024,
    price: "$42,995",
    mileage: "5,200 mi",
    powertrain: "Hybrid AWD",
    image: "/images/vehicles/aurora-lx.svg"
  },
  {
    id: "falcon-gt",
    name: "Falcon GT",
    year: 2023,
    price: "$54,880",
    mileage: "9,400 mi",
    powertrain: "Twin-Turbo V6",
    image: "/images/vehicles/falcon-gt.svg"
  },
  {
    id: "solstice-ev",
    name: "Solstice EV",
    year: 2024,
    price: "$48,440",
    mileage: "3,600 mi",
    powertrain: "Dual Motor EV",
    image: "/images/vehicles/solstice-ev.svg"
  },
  {
    id: "venture-x",
    name: "Venture X",
    year: 2022,
    price: "$37,150",
    mileage: "18,250 mi",
    powertrain: "Turbo I4 AWD",
    image: "/images/vehicles/venture-x.svg"
  },
  {
    id: "tribute-limited",
    name: "Tribute Limited",
    year: 2021,
    price: "$29,990",
    mileage: "24,700 mi",
    powertrain: "V6 FWD",
    image: "/images/vehicles/tribute-limited.svg"
  },
  {
    id: "summit-trail",
    name: "Summit Trail",
    year: 2022,
    price: "$41,875",
    mileage: "15,980 mi",
    powertrain: "Diesel 4x4",
    image: "/images/vehicles/summit-trail.svg"
  }
];
