import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNetworkStats } from '../hooks/useNetworkStats';

export const MoreInfo = ({ network }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { data: stats, isLoading } = useNetworkStats(network);

    return (
        <div className="more-info-container">
            <button
                className="more-info-toggle"
                onClick={() => setIsOpen(!isOpen)}
            >
                <span>{isOpen ? '▲' : '▼'}</span>
                <span>More Info</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        className="more-info-panel"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {isLoading ? (
                            <div className="stat-row">
                                <span>Loading...</span>
                            </div>
                        ) : (
                            <>
                                <div className="stat-row">
                                    <span className="stat-label">Average TPS</span>
                                    <span className="stat-value">
                                        {stats?.avgTps ?? '—'}
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">RPC Latency</span>
                                    <span className="stat-value">
                                        {stats?.latency ? `${stats.latency}ms` : '—'}
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">Avg Block Size</span>
                                    <span className="stat-value">
                                        {stats?.avgBlockSize ? `${(stats.avgBlockSize / 1e6).toFixed(2)}M gas` : '—'}
                                    </span>
                                </div>
                                <div className="stat-row">
                                    <span className="stat-label">Avg Block Time</span>
                                    <span className="stat-value">
                                        {stats?.avgBlockTime ? `${stats.avgBlockTime}s` : '—'}
                                    </span>
                                </div>
                            </>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
