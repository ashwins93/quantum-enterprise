export const Header: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-10 bg-gray-900/95 backdrop-blur-md shadow-2xl shadow-cyan-900/70 p-4 md:p-8 lg:p-12 pb-6 border-b-4 border-cyan-500">
      <header className="text-center mb-6">
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-sky-400 mb-2 tracking-tighter shadow-sm">
          QUANTUM ENTERPRISE IDLE
        </h1>
        <p className="text-lg md:text-xl text-gray-400">
          Master the flow of Chrono-Credits through the Multiverse.
        </p>
      </header>

      {/* Stats Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chrono-Credits */}
        <div className="bg-gray-900/70 p-4 rounded-xl shadow-xl border-l-4 border-cyan-500 shadow-cyan-900/50 transition-colors duration-300">
          <p className="text-sm font-semibold uppercase text-gray-400">
            Chrono-Credits (CC)
          </p>
          <p className="text-3xl font-bold text-white mt-1">
            1.25M <span className="text-xl text-emerald-400">(+15.7K/s)</span>
          </p>
        </div>
        {/* Total Shards */}
        <div className="bg-gray-900/70 p-4 rounded-xl shadow-xl border-l-4 border-indigo-500 shadow-indigo-900/50 transition-colors duration-300">
          <p className="text-sm font-semibold uppercase text-gray-400">
            Total Singularity Shards (SS)
          </p>
          <p className="text-3xl font-bold text-white mt-1">42</p>
        </div>
        {/* Shards Gained This Run */}
        <div className="bg-gray-900/70 p-4 rounded-xl shadow-xl border-l-4 border-fuchsia-500 shadow-fuchsia-900/50 transition-colors duration-300">
          <p className="text-sm font-semibold uppercase text-gray-400">
            SS Gained on Prestige
          </p>
          <p className="text-3xl font-bold text-white mt-1">6</p>
        </div>
      </div>
    </div>
  );
};
