import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTPS } from '../hooks/useTPS';
import { NETWORKS } from '../config/networks';

// UI Components
import { SpeedDisplay } from './ui/SpeedDisplay';
import { NetworkSelector } from './ui/NetworkSelector';
import { RefreshButton } from './ui/RefreshButton';
import { MoreInfo } from './MoreInfo';

export default function SpeedTest() {
  const [currentNet, setCurrentNet] = useState(NETWORKS.SOLANA);
  const [isMoreInfoOpen, setIsMoreInfoOpen] = useState(false);

  // The 'Real' Data Fetching
  // 1. Refresh every 10s by default (requested change)
  // 2. Disabled (false) when More Info is open
  const reloadInterval = isMoreInfoOpen ? false : 10000;
  const { data: tps, isLoading, isError, refetch, isFetching } = useTPS(currentNet, reloadInterval);

  // Derived state for UI
  const displaySpeed = tps ? Math.floor(tps) : 0;
  // loading is true on initial mount data missing
  const loading = isLoading;
  // activecheck is used for the refresh spinner
  const activecheck = isFetching;

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white font-sans selection:bg-green-900 overflow-hidden relative">

      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-b from-gray-900/20 to-black z-0"></div>

      {/* Main Content Area - Flex Grow to take available space */}
      <div className="z-10 flex flex-col items-center justify-center flex-grow w-full max-w-4xl px-4 py-8">

        {/* Status Text (Relative) */}
        <div className="h-8 mb-6">
          <AnimatePresence mode='wait'>
            <motion.div
              key={currentNet.name + loading}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="text-sm md:text-base text-gray-500 font-mono tracking-widest uppercase flex items-center gap-2"
            >
              {activecheck && <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />}
              {loading ? `Connecting to ${currentNet.name}...` : `${currentNet.name} Network`}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* The Hero: Speed Display */}
        <div className="mb-6">
          <SpeedDisplay speed={displaySpeed} loading={loading} error={isError} />
        </div>

        {/* Unit Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-lg md:text-2xl text-gray-600 font-medium mb-8"
        >
          Transactions Per Second
        </motion.div>

        {/* More Info Dropdown - Now Controlled */}
        <MoreInfo
          network={currentNet}
          isOpen={isMoreInfoOpen}
          onToggle={() => setIsMoreInfoOpen(!isMoreInfoOpen)}
        />

        {/* Refresh Action */}
        <div className="mt-8 md:mt-12">
          <RefreshButton onClick={() => refetch()} loading={activecheck} error={isError} />
        </div>
      </div>

      {/* Footer / Navigation - Static layout (pushes up if screen small) */}
      <div className="z-20 w-full flex justify-center pb-8 pt-4">
        <NetworkSelector
          networks={NETWORKS}
          currentNet={currentNet}
          onSelect={setCurrentNet}
          disabled={loading}
        />
      </div>



    </div >
  );
}

