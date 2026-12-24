import { ServiceItem } from "./service-item";

const DEFAULT_SERVICES = [
  {
    id: 1,
    name: "Corte",
    price: 40,
    duration: 40,
  },
  {
    id: 2,
    name: "Barba",
    price: 35,
    duration: 25,
  },
  {
    id: 3,
    name: "Corte + Barba",
    price: 70,
    duration: 60,
  },
];

export function ServicesItemsList() {
  return (
    <div className="flex w-full flex-col gap-4">
      {DEFAULT_SERVICES.map((service) => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </div>
  );
}
