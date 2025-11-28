import { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  showCTA?: boolean;
  ctaText?: string;
  backgroundImage?: string;
  compact?: boolean;
}

export function PageHero({
  title,
  subtitle,
  showCTA = false,
  ctaText = "Talk to us",
  backgroundImage,
  compact = false,
}: PageHeroProps) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "v1" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <section
      className={`relative ${compact ? "pt-32 pb-16" : "pt-40 pb-24"} overflow-hidden`}
      style={{
        background: backgroundImage
          ? `linear-gradient(to bottom, rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url(${backgroundImage})`
          : "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
      data-testid="section-page-hero"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30" />
      
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <h1
          className="font-display text-4xl md:text-5xl lg:text-6xl text-white mb-6 leading-tight"
          data-testid="text-hero-title"
        >
          {title}
        </h1>
        {subtitle && (
          <p
            className="text-white/80 text-lg md:text-xl max-w-3xl mx-auto mb-8"
            data-testid="text-hero-subtitle"
          >
            {subtitle}
          </p>
        )}
        {showCTA && (
          <button
            data-cal-namespace="v1"
            data-cal-link="shivambaldha/v1"
            data-cal-config='{"layout":"month_view"}'
            className="rounded-full px-8 py-3 bg-white text-foreground hover:bg-white/90 transition-colors text-base font-medium"
            data-testid="button-hero-cta"
          >
            {ctaText}
          </button>
        )}
      </div>
    </section>
  );
}
