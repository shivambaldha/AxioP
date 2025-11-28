import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  buttonText?: string;
}

export function CTASection({
  title = "Ready to transform your business with AI?",
  subtitle = "Our AI solutions handle complex workflows at scale, delivering measurable improvements and faster decision-making across your organization.",
  buttonText = "Talk to us",
}: CTASectionProps) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "v1" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <section className="py-24 bg-muted/30" data-testid="section-cta">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2
          className="font-display text-3xl md:text-4xl lg:text-5xl text-foreground mb-6"
          data-testid="text-cta-title"
        >
          {title}
        </h2>
        <p
          className="text-muted-foreground text-lg mb-8 max-w-2xl mx-auto"
          data-testid="text-cta-subtitle"
        >
          {subtitle}
        </p>
        <button
          data-cal-namespace="v1"
          data-cal-link="shivambaldha/v1"
          data-cal-config='{"layout":"month_view"}'
          className="rounded-full px-8 py-3 bg-foreground text-background hover:bg-foreground/90 transition-colors text-base font-medium"
          data-testid="button-cta-talk-to-us"
        >
          {buttonText}
        </button>
      </div>
    </section>
  );
}
