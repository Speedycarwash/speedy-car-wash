import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { Settings } from "@/lib/types";

export function ClosingCta({ settings }: { settings: Settings }) {
  return (
    <section className="relative overflow-hidden bg-brand-deep py-16 text-white md:py-24">
      <div
        aria-hidden
        className="speed-lines pointer-events-none absolute -right-10 top-1/2 h-24 w-48 -translate-y-1/2 opacity-20 md:w-80"
      />
      <div className="relative mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 className="text-5xl sm:text-6xl md:text-7xl">Ready for a clean car?</h2>
        <p className="mt-4 text-lg text-white/85">Open {settings.hours}. Just drive in.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href={settings.whatsappUrl}
            variant="sun"
            icon={<MessageCircle size={20} aria-hidden />}
          >
            WhatsApp us
          </Button>
          <Button href={settings.phoneTel} variant="ghost" icon={<Phone size={20} aria-hidden />}>
            Call {settings.phoneDisplay}
          </Button>
        </div>
      </div>
    </section>
  );
}
