import { cva } from "class-variance-authority";

const button = cva(
  ["w-full", "py-2", "px-4", "rounded-lg", "font-bold", "text-sm"],
  {
    variants: {
      automated: {
        true: [
          "bg-emerald-700/50",
          "text-emerald-300",
          "cursor-default",
          "shadow-md",
          "shadow-emerald-900/50",
        ],
        false: [
          "button-pulse",
          "transition-colors",
          "bg-amber-600",
          "hover:bg-amber-700",
          "text-white",
          "shadow-md",
          "shadow-amber-900/50",
          "cursor-pointer",
        ],
      },
    },
    defaultVariants: {
      automated: true,
    },
  }
);

export const AutomationButton = ({
  isAutomated,
  managerCost,
}: {
  isAutomated: boolean;
  managerCost: string;
}) => {
  return (
    <button className={button({ automated: isAutomated })}>
      {isAutomated ? "Automated" : `Hire Manager (${managerCost} CC)`}
    </button>
  );
};
