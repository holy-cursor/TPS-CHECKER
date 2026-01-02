import { useQuery } from '@tanstack/react-query';
import { Connection } from '@solana/web3.js';
import { ethers } from 'ethers';
import { NETWORKS } from '../config/networks';

/**
 * Fetches the current TPS for a given network.
 * @param {Object} network - The network object
 * @returns {Promise<number>} - The calculated TPS
 */
const fetchTPS = async (network) => {
    // Resolve RPC URL: Environment Variable > Fallback > Default
    const rpcUrl = (network.rpcEnv && import.meta.env[network.rpcEnv]) || network.fallback;

    try {
        if (network.type === 'sol') {
            const connection = new Connection(rpcUrl);
            const samples = await connection.getRecentPerformanceSamples(1);
            if (samples.length > 0) {
                const sample = samples[0];
                const txCount = sample.numNonVoteTransactions ?? sample.numTransactions;
                return txCount / sample.samplePeriodSecs;
            }
        }

        else if (network.type === 'evm') {
            const provider = new ethers.JsonRpcProvider(rpcUrl);

            // 1. Get latest block
            const latestBlockNum = await provider.getBlockNumber();

            // 2. Window Size: 5 for ETH, 20 for high-perf, 10 for standard L2s
            const highPerfChains = ['HyperEVM', 'Monad', 'Abstract', 'ApeChain', 'Lens Network'];
            let sampleCount = 10;
            if (network.name === 'Ethereum') sampleCount = 5;
            else if (highPerfChains.includes(network.name)) sampleCount = 20;

            // 3. Fetch blocks
            const blockPromises = [];
            for (let i = 0; i < sampleCount; i++) {
                blockPromises.push(provider.getBlock(latestBlockNum - i));
            }
            const blocks = await Promise.all(blockPromises);

            // 4. Valid blocks only
            const validBlocks = blocks.filter(b => b !== null);

            // ZKSync / Fast Chain Stability: 
            // If only 1 block is found (or window too small), estimate based on that single block.
            if (validBlocks.length === 1) {
                const b = validBlocks[0];
                const txs = b.prefetchedTransactionCount ?? b.transactions.length;
                return txs; // Assume 1s block time for high-perf chains (TPS = Tx Count)
            }
            if (validBlocks.length < 2) return 0;

            // 5. Calculate TPS
            const latest = validBlocks[0];
            const oldest = validBlocks[validBlocks.length - 1];
            let timeElapsed = latest.timestamp - oldest.timestamp;

            // Fix for Fast Chains/Empty Blocks: If time diff is 0 or negative, default to 1s
            if (timeElapsed <= 0) timeElapsed = 1;

            const totalTxs = validBlocks.reduce((sum, b) => {
                return sum + (b.prefetchedTransactionCount ?? b.transactions.length);
            }, 0);

            return totalTxs / timeElapsed;
        }

        // --- Adapters for Non-EVM Chains ---
        else if (network.type === 'aptos') {
            const fetchAptos = async (url) => {
                const response = await fetch(`${url}/v1/transactions?limit=25`);
                if (!response.ok) throw new Error(`Status ${response.status}`);
                return await response.json();
            };

            try {
                let txs;
                try {
                    txs = await fetchAptos(rpcUrl);
                } catch (e) {
                    // CORS fallback: Try the public fallback URL if the primary (Alchemy) failed
                    if (network.fallback && network.fallback !== rpcUrl) {
                        txs = await fetchAptos(network.fallback);
                    } else throw e;
                }

                if (Array.isArray(txs) && txs.length > 5) {
                    const first = txs[0];
                    const last = txs[txs.length - 1];
                    // Timestamp in microseconds. Use Math.abs to handle diff sort orders.
                    const duration = Math.abs(parseInt(first.timestamp) - parseInt(last.timestamp)) / 1000000;
                    if (duration > 0) return (txs.length / duration);
                }
            } catch (e) { }
        }
        else if (network.type === 'starknet') {
            // Starknet Multi-Block Fetch (10 blocks)
            const fetchStarknetBlock = async (url, blockId) => {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        jsonrpc: '2.0',
                        id: 1,
                        method: 'starknet_getBlockWithTxHashes',
                        params: [blockId]
                    })
                });
                if (!response.ok) throw new Error(`Status ${response.status}`);
                return await response.json();
            };

            try {
                const activeUrl = network.fallback; // Use Nethermind directly (CORS friendly)

                // 1. Get latest block number
                const latestRes = await fetchStarknetBlock(activeUrl, 'latest');
                if (!latestRes.result) return 0;
                const latestBlockNum = latestRes.result.block_number;

                // 2. Fetch 10 blocks
                const blockPromises = [];
                for (let i = 0; i < 10; i++) {
                    blockPromises.push(fetchStarknetBlock(activeUrl, { block_number: latestBlockNum - i }));
                }
                const blocks = await Promise.all(blockPromises);

                // 3. Filter valid blocks
                const validBlocks = blocks.filter(b => b.result && b.result.transactions);
                if (validBlocks.length < 2) return 0;

                // 4. Calculate TPS
                const latest = validBlocks[0].result;
                const oldest = validBlocks[validBlocks.length - 1].result;
                const totalTxs = validBlocks.reduce((sum, b) => sum + b.result.transactions.length, 0);
                const timeElapsed = latest.timestamp - oldest.timestamp;

                if (timeElapsed > 0) return totalTxs / timeElapsed;
            } catch (e) { }
        }
        else if (network.type === 'tron') {
            try {
                const response = await fetch(`${rpcUrl}/wallet/getnowblock`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({})
                });
                const data = await response.json();
                if (data && data.block_header) {
                    const txs = data.transactions ? data.transactions.length : 0;
                    return txs / 3;
                }
            } catch (e) { }
        }

        return 0;
    } catch (error) {
        // console.warn(`Failed TPS fetch for ${network.name}`, error);
        return 0;
    }
};

/**
 * Custom hook to get live TPS data.
 */
export const useTPS = (network, refetchInterval = 3000) => {
    return useQuery({
        queryKey: ['tps', network.name],
        queryFn: () => fetchTPS(network),
        refetchInterval,
        refetchOnWindowFocus: true,
        retry: 1,
        placeholderData: (previousData) => previousData,
    });
};
