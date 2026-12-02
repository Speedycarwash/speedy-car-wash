// Google Maps ratings per outlet, read from each outlet's Google listing on 2 Dec 2026.
// Not live: update the numbers here when you want them refreshed. `avg` is computed from the
// star breakdown (5/4/3/2/1 counts) and only used to order outlets that show the same rating.
export const REVIEWS_AS_OF = "December 2026";

type Stars = [five: number, four: number, three: number, two: number, one: number];

export type OutletReviews = {
  rating: number; // as Google shows it, one decimal
  count: number;
  stars: Stars;
  /** Link that opens the outlet's Google listing (reviews tab is one click away). */
  url: string;
};

export const OUTLET_REVIEWS: Record<string, OutletReviews> = {
  telipok: {
    rating: 4.8,
    count: 164,
    stars: [152, 4, 2, 3, 3],
    url: "https://www.google.com/maps/place/Speedy+Car+Wash+Telipok/@6.078881,116.1888776,17z/data=!3m1!4b1!4m6!3m5!1s0x323b13759abc1b89:0x119ee7a71f5538b6!8m2!3d6.078881!4d116.1888776!16s%2Fg%2F11wqfhl560",
  },
  tuaran: {
    rating: 4.2,
    count: 230,
    stars: [127, 49, 33, 12, 9],
    url: "https://goo.gl/maps/iLDxi7uhiSrVmyYe9",
  },
  penampang: {
    rating: 4.1,
    count: 251,
    stars: [0, 0, 0, 0, 0], // breakdown not captured; only the rounded rating is needed (no tie)
    url: "https://goo.gl/maps/C4ineSSvYiBxRbVp6",
  },
  likas: {
    rating: 4.0,
    count: 159,
    stars: [96, 19, 16, 7, 21],
    url: "https://goo.gl/maps/hy2qVztUgDqE74Pt7",
  },
  putatan: {
    rating: 4.0,
    count: 133,
    stars: [78, 14, 17, 6, 18],
    url: "https://goo.gl/maps/B6WugEpz78ZY7JXi9",
  },
  kepayan: {
    rating: 3.9,
    count: 360,
    stars: [154, 94, 62, 30, 20],
    url: "https://goo.gl/maps/r8ieCdiKz39BrkME6",
  },
};

/** Exact average from the star breakdown; falls back to the rounded rating when it is empty. */
export function exactAverage(r: OutletReviews): number {
  const total = r.stars.reduce((a, b) => a + b, 0);
  if (!total) return r.rating;
  return r.stars.reduce((sum, n, i) => sum + n * (5 - i), 0) / total;
}
