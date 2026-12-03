import type { Metadata } from "next";
import { OutletsBody } from "@/components/outlets/OutletsBody";
import { alternatesFor } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Car Wash Outlets in Kota Kinabalu & Tuaran",
  description:
    "6 drive-thru car wash outlets: Putatan, Likas, Kepayan, Penampang, Tuaran and Telipok. Addresses, phone numbers, open daily 8AM to 8PM.",
  alternates: alternatesFor("en", { en: "/outlets/", ms: "/ms/cawangan/", zh: "/zh/outlets/" }),
};

export default function OutletsPage() {
  return <OutletsBody lang="en" />;
}
