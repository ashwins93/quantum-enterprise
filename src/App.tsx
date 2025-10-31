import { BusinessCard } from "./components/business-card";
import { GlobalUpgrades } from "./components/global-upgrades";
import { Header } from "./components/header";
import { PrestigePanel } from "./components/prestige-panel";
import { BUSINESS_DATA } from "./core/gamedata";

function App() {
  return (
    <div>
      <Header />
      <div className="container mx-auto px-4 md:px-8 lg:px-12 mt-80">
        <div className="flex flex-col gap-4 py-5">
          {/* Business List (Col 1-3/4) */}
          <div className="xl:col-span-3 2xl:col-span-4 space-y-6 md:grid md:grid-cols-2 md:gap-6 md:space-y-0 ">
            {BUSINESS_DATA.map((data, i) => (
              <BusinessCard
                key={data.id}
                {...data}
                level={5}
                buy1Cost={1800}
                buy10Cost={25000}
                buyMaxCost={40000}
                income="12.5 CC"
                interval="0.5s"
                progress={75}
                isAutomated={i === 0}
                managerCost={6000}
              />
            ))}
          </div>

          <div className="space-y-10">
            <GlobalUpgrades />
            <PrestigePanel />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
