import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page does not exist or has moved. Go to the Speedy Car Wash home page, outlets or price list.",
};

export default function NotFound() {
  return (
    <PageHero
      eyebrow="Error 404"
      title="We can't find that page"
      intro="The page may have moved or the link may be wrong. Try one of these instead."
    >
      <div className="flex flex-wrap gap-3">
        <Button href="/" variant="sun">
          Home
        </Button>
        <Button href="/outlets/" variant="ghost">
          Outlets
        </Button>
        <Button href="/services/" variant="ghost">
          Prices
        </Button>
      </div>
    </PageHero>
  );
}
