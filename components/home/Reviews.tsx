import { Star } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import type { Review, Settings } from "@/lib/types";

export function Reviews({ reviews, settings }: { reviews: Review[]; settings: Settings }) {
  const featured = reviews.filter((r) => r.featured).sort((a, b) => a.sort - b.sort);
  return (
    <Section eyebrow="Reviews" title="What drivers say">
      <div className="mb-8 flex items-center gap-3">
        <Star size={36} className="fill-sun text-sun" aria-hidden />
        <p className="text-lg">
          <span className="font-display text-5xl font-extrabold italic text-brand">
            {settings.googleRating}
          </span>{" "}
          <span className="text-muted">from {settings.googleReviewCount} Google reviews</span>
        </p>
      </div>
      {featured.length > 0 && (
        <Reveal className="grid gap-4 md:grid-cols-2">
          {featured.map((r) => (
            <figure
              key={r.id}
              data-reveal
              className="rounded-(--radius-card) border border-brand-line bg-brand-soft p-6"
            >
              <blockquote className="text-lg">{r.text}</blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-muted">
                {r.author}, {r.date.slice(0, 4)}
              </figcaption>
            </figure>
          ))}
        </Reveal>
      )}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href={settings.googleReviewsUrl} variant="brand">
          See all on Google
        </Button>
        <Button href={settings.googleWriteReviewUrl} variant="outline">
          Write a review
        </Button>
      </div>
    </Section>
  );
}
