import { useEffect, ReactNode } from "react";
import { getCalApi } from "@calcom/embed-react";

const CAL_LINK = "shivambaldha/v1";

interface CalButtonProps {
  children: ReactNode;
  className?: string;
  "data-testid"?: string;
  size?: string;
}

export function CalButton({
  children,
  className = "px-6 py-2 rounded-full bg-foreground text-background hover:bg-foreground/90 transition-colors",
  "data-testid": testId,
}: CalButtonProps) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace: "v1" });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  return (
    <button
      data-cal-namespace="v1"
      data-cal-link={CAL_LINK}
      data-cal-config='{"layout":"month_view"}'
      className={className}
      data-testid={testId}
    >
      {children}
    </button>
  );
}
