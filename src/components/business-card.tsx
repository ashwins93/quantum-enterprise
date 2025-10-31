import type { CSSProperties } from "react";
import { Button } from "./button";
import { ProductionButton } from "./production-button";
import { AutomationButton } from "./automation-button";
import { formatNumber } from "../utils";

interface BusinessCardProps {
  name: string;
  level: number;
  income: string;
  interval: string;
  progress: number;
  isAutomated: boolean;
  managerCost: number;
  buy1Cost: number;
  buy10Cost: number;
  buyMaxCost: number;
}

export const BusinessCard: React.FC<BusinessCardProps> = ({
  name,
  level,
  income,
  interval,
  progress,
  isAutomated,
  managerCost,
  buy1Cost,
  buy10Cost,
  buyMaxCost,
}) => {
  return (
    <div className="business-card p-6 rounded-xl shadow-2xl shadow-cyan-900/30 transition-all duration-300 border border-gray-700">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-extrabold text-cyan-300">{name}</h3>
        <div className="text-right">
          <p className="text-xs uppercase text-gray-400">Level</p>
          <p className="text-4xl font-mono font-black text-white">{level}</p>
        </div>
      </div>

      {/* Production Bar */}
      <div className="h-3 mb-4 bg-gray-700 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full rounded-full bg-linear-to-r from-sky-500 to-cyan-500 w-(--width)"
          style={{ "--width": `${progress}%` } as CSSProperties}
        ></div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-5 text-sm">
        <p className="text-gray-400">Income/Cycle:</p>{" "}
        <p className="text-right font-semibold text-white">{income} CC</p>
        <p className="text-gray-400">Interval:</p>{" "}
        <p className="text-right font-semibold text-white">{interval}</p>
      </div>

      <ProductionButton isAutomated={isAutomated} />

      <div className="grid grid-cols-3 gap-3">
        <Button>Buy 1 ({formatNumber(buy1Cost)} CC)</Button>
        <Button>Buy 10 ({formatNumber(buy10Cost)} CC)</Button>
        <Button>Buy MAX ({formatNumber(buyMaxCost)} CC)</Button>
      </div>

      {/* Automation Button */}
      <div className="mt-4">
        <AutomationButton
          managerCost={formatNumber(managerCost)}
          isAutomated={isAutomated}
        />
      </div>
    </div>
  );
};
