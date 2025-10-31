import { UPGRADE_DATA } from "../core/gamedata";
import { formatNumber } from "../utils";
import { UpgradeButton } from "./upgrade-button";

export const GlobalUpgrades = () => {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700 shadow-emerald-900/50">
      <h2 className="text-2xl font-bold mb-4 text-emerald-400 border-b border-gray-700 pb-3">
        Global Upgrades
      </h2>
      <div className="space-y-4">
        {UPGRADE_DATA.map((upgrade, index) => {
          const buttonText = upgrade.purchased
            ? "PURCHASED"
            : `Buy (${formatNumber(upgrade.cost)})`;

          return (
            <div
              key={index}
              className="p-4 rounded-lg bg-gray-800 border border-gray-700"
            >
              <p className="text-lg font-semibold text-white">{upgrade.name}</p>
              <p className="text-sm text-gray-400 mb-3">
                {upgrade.description}
              </p>
              <UpgradeButton upgradePurchased={upgrade.purchased}>
                {buttonText}
              </UpgradeButton>
            </div>
          );
        })}
      </div>
    </div>
  );
};
