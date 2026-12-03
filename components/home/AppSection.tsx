import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import type { Settings } from "@/lib/types";
import { tr } from "@/lib/ui-text";
import type { Lang } from "@/lib/seo";

// Renders nothing until at least one store URL is configured.
export function AppSection({ lang, settings }: { lang: Lang; settings: Settings }) {
  const { appStoreUrl, playStoreUrl } = settings;
  if (!appStoreUrl && !playStoreUrl) return null;
  return (
    <Section tone="soft" eyebrow={tr(lang, "Get the app")} title={tr(lang, "Speedy Car Wash on your phone")}>
      <div className="flex flex-col gap-3 sm:flex-row">
        {appStoreUrl && (
          <Button href={appStoreUrl} variant="brand">
            App Store
          </Button>
        )}
        {playStoreUrl && (
          <Button href={playStoreUrl} variant="brand">
            Google Play
          </Button>
        )}
      </div>
    </Section>
  );
}
