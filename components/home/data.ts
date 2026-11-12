import type { ServicePrice } from "@/lib/types";

/** Headline price: the cheapest Normal Wash row (never hardcoded). */
export function startingPrice(prices: ServicePrice[]): number {
  const normal = prices.filter((p) => p.amount !== null && /^normal wash/i.test(p.name));
  const pool = normal.length
    ? normal
    : prices.filter((p) => p.category === "car-wash" && p.amount !== null);
  return pool.length ? Math.min(...pool.map((p) => p.amount as number)) : 0;
}

/** Find a price row by stable id, falling back to a name pattern. */
export function findPrice(
  prices: ServicePrice[],
  id: string,
  namePattern: RegExp,
): ServicePrice | undefined {
  return prices.find((p) => p.id === id) ?? prices.find((p) => namePattern.test(p.name));
}
