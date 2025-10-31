import { cva } from "class-variance-authority";

interface UpgradeButtonProps
  extends React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  > {
  upgradePurchased: boolean;
}

const upgradeBtn = cva(
  [
    "w-full",
    "py-2",
    "rounded-lg",
    "font-bold",
    "text-sm",
    "button-pulse",
    "transition-colors",
  ],
  {
    variants: {
      purchased: {
        true: [
          "bg-purple-700/50",
          "text-purple-300",
          "cursor-default",
          "shadow-inner",
        ],
        false: [
          "bg-purple-600",
          "hover:bg-purple-700",
          "text-white",
          "shadow-md",
          "shadow-purple-900/50",
        ],
      },
    },
  }
);

export const UpgradeButton: React.FC<UpgradeButtonProps> = ({
  children,
  disabled,
  upgradePurchased,
}) => {
  const btnClass = upgradeBtn({ purchased: upgradePurchased });

  return (
    <button className={btnClass} disabled={disabled}>
      {children}
    </button>
  );
};
