export const ProductionButton = ({ isAutomated }: { isAutomated: boolean }) => {
  return (
    <button
      className="w-full mb-3 py-3 px-4 rounded-lg font-bold button-pulse transition-colors bg-linear-(--gradient-cyan) text-white shadow-lg shadow-cyan-500/30 disabled:bg-gray-600 disabled:cursor-not-allowed cursor-pointer"
      disabled={isAutomated}
    >
      Produce Manually
    </button>
  );
};
