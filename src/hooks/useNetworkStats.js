import { useQuery } from '@tanstack/react-query';
import { ethers } from 'ethers';
import { Connection } from '@solana/web3.js';

/**
 * Fetches extended network statistics (Average TPS, Latency, Block Size, Block Time).
 * Uses a larger sample window (50 blocks for EVM) for stable averages.
 * @param {Object} network - The network object
 * @returns {Promise<Object>} - { avgTps, latency, avgBlockSize, avgBlockTime }
 */
const fetchNetworkStats = async (network) => {
    const rpcUrl = (network.rpcEnv && import.meta.env[network.rpcEnv]) || network.fallback;
    const startTime = Date.now();

    try {
        if (network.type === 'sol') {
            const connection = new Connection(rpcUrl);
            const samples = await connection.getRecentPerformanceSamples(60); // ~1 minute
            const latency = Date.now() - startTime;

            if (samples.length > 0) {
                const totalTxs = samples.reduce((sum, s) => sum + (s.numNonVoteTransactions ?? s.numTransactions), 0);
                const totalTime = samples.reduce((sum, s) => sum + s.samplePeriodSecs, 0);
                const avgTps = totalTime > 0 ? totalTxs / totalTime : 0;

                return {
                    avgTps: Math.round(avgTps),
                    latency,
                    avgBlockSize: null, // Not applicable for Solana in same way
                    avgBlockTime: samples.length > 0 ? Math.round(totalTime / samples.length) : null,
                };
            }
        }

        else if (network.type === 'evm') {
            const provider = new ethers.JsonRpcProvider(rpcUrl);
            const latestBlockNum = await provider.getBlockNumber();

            // Fetch 50 blocks for average calculation
            const sampleCount = 50;
            const blockPromises = [];
            for (let i = 0; i < sampleCount; i++) {
                blockPromises.push(provider.getBlock(latestBlockNum - i));
            }
            const blocks = await Promise.all(blockPromises);
            const latency = Date.now() - startTime;

            const validBlocks = blocks.filter(b => b !== null);
            if (validBlocks.length < 2) return null;

            // Calculate metrics
            const latest = validBlocks[0];
            const oldest = validBlocks[validBlocks.length - 1];
            const timeElapsed = latest.timestamp - oldest.timestamp || 1;

            const totalTxs = validBlocks.reduce((sum, b) => sum + (b.prefetchedTransactionCount ?? b.transactions.length), 0);
            const totalGas = validBlocks.reduce((sum, b) => sum + Number(b.gasUsed || 0), 0);

            return {
                avgTps: Math.round(totalTxs / timeElapsed),
                latency,
                avgBlockSize: Math.round(totalGas / validBlocks.length), // Gas as proxy for size
                avgBlockTime: (timeElapsed / (validBlocks.length - 1)).toFixed(1),
            };
        }

        // Non-EVM chains - return basic stats
        return {
            avgTps: null,
            latency: Date.now() - startTime,
            avgBlockSize: null,
            avgBlockTime: null,
        };

    } catch (error) {
        return {
            avgTps: null,
            latency: Date.now() - startTime,
            avgBlockSize: null,
            avgBlockTime: null,
        };
    }
};

/**
 * Custom hook to get extended network statistics.
 * Refreshes every 10 seconds (slower than live TPS).
 */
export const useNetworkStats = (network) => {
    return useQuery({
        queryKey: ['networkStats', network.name],
        queryFn: () => fetchNetworkStats(network),
        refetchInterval: 10000, // Every 10s
        refetchOnWindowFocus: true,
        retry: 1,
        staleTime: 5000,
    });
};
