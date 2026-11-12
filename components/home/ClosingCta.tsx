import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { CallLine, Settings } from "@/lib/types";
import { CallChooser } from "@/components/layout/CallChooser";

const ghost =
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-white/70 px-6 font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-brand-deep";

export function ClosingCta({ settings, callLines }: { settings: Settings; callLines: CallLine[] }) {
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
          <CallChooser lines={callLines} className={ghost}>
            <Phone size={20} aria-hidden />
            Call an outlet
          </CallChooser>
        </div>
      </div>
    </section>
  );
}
