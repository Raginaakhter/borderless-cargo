export type Service = "cargo" | "courier";

/** Sample rates, in Australian dollars. */
export const rates = {
  cargoUpTo20: 12,
  cargoOver20: 10.5,
  courier: 28,
  auspostLabel: 9.5,
  fragile: 5,
  takaPerDollar: 80,
  volumetricDivisor: 5000,
};

export const cities: Record<"australia" | "bangladesh", string[]> = {
  australia: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
  bangladesh: ["Dhaka", "Chattogram", "Sylhet", "Khulna", "Rajshahi"],
};

export const routes: Record<Service, { title: string; short: string; note: string; from: string[]; to: string[] }> = {
  cargo: { title: "Australia to Bangladesh", short: "Cargo to Bangladesh", note: "Cargo, by shared flight", from: cities.australia, to: cities.bangladesh },
  courier: { title: "Bangladesh to Australia", short: "Courier to Australia", note: "Courier, express", from: cities.bangladesh, to: cities.australia },
};

export type Parcel = {
  service: Service;
  weight: number;
  boxes?: number;
  length?: number;
  width?: number;
  height?: number;
  fragile?: boolean;
  label?: boolean;
};

const positive = (n: number | undefined) => (n && Number.isFinite(n) && n > 0 ? n : 0);

/** Weight is the total for the shipment. Dimensions are for one box. */
export function quote(p: Parcel) {
  const real = positive(p.weight);
  const volumetric =
    (positive(p.length) * positive(p.width) * positive(p.height) * Math.max(1, positive(p.boxes))) / rates.volumetricDivisor;
  const charged = Math.max(real, volumetric);
  const rate = p.service === "courier" ? rates.courier : charged > 20 ? rates.cargoOver20 : rates.cargoUpTo20;
  const extras = (p.fragile ? rates.fragile : 0) + (p.label ? rates.auspostLabel : 0);
  const total = charged > 0 ? charged * rate + extras : 0;
  return { real, volumetric, charged, rate, total, taka: total * rates.takaPerDollar };
}

export const aud = (n: number) => `A$${n.toLocaleString("en-AU", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
export const taka = (n: number) => `৳${Math.round(n).toLocaleString("en-AU")}`;
export const kg = (n: number) => `${n.toFixed(1)} kg`;
