/**
 * Store knowledge for the JARVIS assistant.
 *
 * Product facts always come from the live database via the tools in
 * `assistant.tools.ts`. This file only holds the store profile and studio
 * service list, mirrored from the storefront config (`public/app/config.js`)
 * so a spoken answer matches what the website shows.
 */
export const STORE_INFO = {
  brand: "Royal Accessories",
  phone: "+91 63099 41111",
  phoneTel: "+916309941111",
  whatsapp: "https://wa.me/916309941111",
  email: "royalaccessories7712racex@gmail.com",
  address:
    "#2B, Beside New Andhra Hospital, Beside 5th Number Bus Stop, Governorpet, Vijayawada – 520002, Andhra Pradesh, India.",
  hours: "Open until 9 PM — call to confirm today's timings",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Royal+Car+Accessories,+2B,+Beside+New+Andhra+Hospital,+Beside+5th+Number+Bus+Stop,+Governorpet,+Vijayawada+520002,+Andhra+Pradesh",
  freeDeliveryAbove: "₹2,000",
  deliveryFee: "₹99",
  gst: "18%",
} as const;

export type StoreService = {
  name: string;
  from: string;
};

/** Studio services, aligned with the storefront services section. */
export const STORE_SERVICES: StoreService[] = [
  { name: "Paint Protection Film (PPF)", from: "from ₹55,000" },
  { name: "Ceramic Coating", from: "from ₹12,000" },
  { name: "Alloy Wheels & Tyres", from: "from ₹20,000" },
  { name: "4×4 Modification", from: "from ₹60,000" },
  { name: "Interior Upgrades", from: "from ₹8,000" },
  { name: "Car Accessories", from: "from ₹500" },
  { name: "Thar Mods", from: "from ₹30,000" },
  { name: "Sound Proofing", from: "from ₹10,000" },
  { name: "Premium Car Audio", from: "from ₹15,000" },
  { name: "Lighting Upgrades", from: "from ₹3,000" },
  { name: "Wheel Alignment", from: "from ₹800" },
  { name: "Performance Upgrades", from: "on enquiry" },
  { name: "Car Detailing", from: "from ₹2,500" },
];
