import Wrapper from "@/src/shared/components/layout/wrapper";
import { HomeIcons } from "./icons";

type Amenity = { label: string; icon: keyof typeof HomeIcons };

const AMENITIES: Amenity[] = [
  { label: "Business Services", icon: "Printer" },
  { label: "Electric Vehicle Charging", icon: "EvCharging" },
  { label: "Meeting Facilities", icon: "Presentation" },
  { label: "Restaurant On-Site", icon: "Utensils" },

  { label: "Concierge", icon: "ConciergeBell" },
  { label: "Fitness Center", icon: "Dumbbell" },
  { label: "Self-Parking", icon: "Parking" },
  { label: "Room Service", icon: "RoomService" },

  { label: "Digital Check-In", icon: "Smartphone" },
  { label: "Free Internet Access", icon: "Wifi" },
  { label: "Valet Parking", icon: "Parking" },
  { label: "Spa", icon: "Flower" },

  { label: "Digital Key", icon: "Key" },
  { label: "Laundry", icon: "Shirt" },
  { label: "Pet Friendly", icon: "PawPrint" },
];

export default function AmenitiesComponent() {
  return (
    <section className="bg-background py-14 md:py-20">
      <h2 className="text-center font-heading text-4xl font-light uppercase tracking-[0.2em] text-foreground md:text-5xl">
        Amenities
      </h2>

      <Wrapper className="mt-10 md:mt-12">
        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-flow-col md:grid-cols-4 md:grid-rows-4">
          {AMENITIES.map(({ label, icon }) => {
            const Icon = HomeIcons[icon] as (props: {
              size?: number;
              className?: string;
            }) => React.JSX.Element;

            return (
              <li key={label} className="flex items-center gap-4">
                <Icon className="size-7 shrink-0 text-brand-primary-dark" />
                <span className="text-sm text-foreground">{label}</span>
              </li>
            );
          })}
        </ul>
      </Wrapper>
    </section>
  );
}
