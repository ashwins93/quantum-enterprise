export const PrestigePanel: React.FC = () => {
  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-2xl border border-gray-700 shadow-fuchsia-900/50">
      <h2 className="text-2xl font-bold mb-4 text-fuchsia-400 border-b border-gray-700 pb-3">
        Singularity
      </h2>

      <p className="text-gray-400 mb-4">
        Perform a Singularity Reset to gain{" "}
        <strong>Singularity Shards (SS)</strong>. These shards provide a
        <strong>permanent global income boost</strong>.
      </p>

      <p className="text-lg font-semibold text-fuchsia-300 mb-4">
        Current SS Multiplier:{" "}
        <span className="font-extrabold text-white">3.10x</span>
      </p>

      <button className="w-full py-3 rounded-xl font-bold text-lg button-pulse transition-colors bg-linear-(--gradient-fuchsia) text-white shadow-lg shadow-fuchsia-500/50">
        Perform Singularity Reset (Gain 6 SS)
      </button>
    </div>
  );
};
