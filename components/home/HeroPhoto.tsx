// Hero photo (generated with Karya, GPT Image 2.5 Flare). Two placements:
// - "desktop": fills the right side of the hero and fades into the blue on its left edge.
// - "mobile": full-width band under the headline and buttons.
// HeroStage animates [data-hero-car] in and drifts [data-hero-parallax] on scroll.
import Image from "next/image";
import { img } from "@/lib/images";

const ALT =
  "Yellow car covered in red, yellow and blue Rainbow Shampoo foam driving out of a Speedy drive-thru wash tunnel";

export function HeroPhoto({ variant }: { variant: "desktop" | "mobile" }) {
  if (variant === "desktop") {
    return (
      <div
        data-hero-car
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[62%] md:block"
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, black 28%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 28%)",
        }}
      >
        <div data-hero-parallax className="absolute -inset-y-8 inset-x-0">
          <Image
            src={img("hero-car")}
            alt={ALT}
            fill
            priority
            sizes="62vw"
            className="object-cover object-[70%_center]"
          />
        </div>
      </div>
    );
  }
  return (
    <div
      data-hero-car
      className="relative -mx-4 mt-2 aspect-[4/3] overflow-hidden sm:-mx-6 md:hidden"
      style={{
        maskImage: "linear-gradient(to bottom, transparent 0%, black 18%)",
        WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 18%)",
      }}
    >
      <Image
        src={img("hero-car")}
        alt={ALT}
        fill
        sizes="100vw"
        className="object-cover object-[72%_center]"
      />
    </div>
  );
}
