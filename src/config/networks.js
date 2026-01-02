export const NETWORKS = {
    // --- Core ---
    SOLANA: {
        name: 'Solana',
        type: 'sol',
        rpcEnv: 'VITE_SOLANA_RPC_URL',
        fallback: 'https://rpc.ankr.com/solana'
    },
    ETHEREUM: {
        name: 'Ethereum',
        type: 'evm',
        rpcEnv: 'VITE_ETHEREUM_RPC_URL',
        fallback: 'https://rpc.ankr.com/eth'
    },
    BASE: {
        name: 'Base',
        type: 'evm',
        rpcEnv: 'VITE_BASE_RPC_URL',
        fallback: 'https://rpc.ankr.com/base'
    },

    // --- Requested EVM Chains ---
    OPTIMISM: { name: 'Optimism', type: 'evm', rpcEnv: 'VITE_OPTIMISM_RPC_URL', fallback: 'https://rpc.ankr.com/optimism' },
    ARBITRUM: { name: 'Arbitrum', type: 'evm', rpcEnv: 'VITE_ARBITRUM_RPC_URL', fallback: 'https://rpc.ankr.com/arbitrum' },
    POLYGON: { name: 'Polygon', type: 'evm', rpcEnv: 'VITE_POLYGON_RPC_URL', fallback: 'https://rpc.ankr.com/polygon' },
    AVALANCHE: { name: 'Avalanche', type: 'evm', rpcEnv: 'VITE_AVALANCHE_RPC_URL', fallback: 'https://rpc.ankr.com/avalanche' },
    BSC: { name: 'BNB Smart Chain', type: 'evm', rpcEnv: 'VITE_BSC_RPC_URL', fallback: 'https://rpc.ankr.com/bsc' },

    MANTLE: { name: 'Mantle', type: 'evm', rpcEnv: 'VITE_MANTLE_RPC_URL', fallback: 'https://rpc.mantle.xyz' },
    SCROLL: { name: 'Scroll', type: 'evm', rpcEnv: 'VITE_SCROLL_RPC_URL', fallback: 'https://rpc.scroll.io' },
    LINEA: { name: 'Linea', type: 'evm', rpcEnv: 'VITE_LINEA_RPC_URL', fallback: 'https://rpc.linea.build' },

    // --- New / High Perf EVM ---
    MONAD: { name: 'Monad', type: 'evm', rpcEnv: 'VITE_MONAD_RPC_URL', fallback: 'https://rpc.monad.xyz' },
    MEGAETH: { name: 'MegaETH Testnet', type: 'evm', rpcEnv: 'VITE_MEGAETH_RPC_URL', fallback: 'https://rpc.megaeth.systems' },
    HYPEREVM: { name: 'HyperEVM', type: 'evm', rpcEnv: 'VITE_HYPEREVM_RPC_URL', fallback: 'https://rpc.hyperliquid.xyz/evm' },
    BERACHAIN: { name: 'Berachain', type: 'evm', rpcEnv: 'VITE_BERACHAIN_RPC_URL', fallback: 'https://rpc.berachain.com' },

    // --- Specific Contexts ---
    WORLD: { name: 'World Chain', type: 'evm', rpcEnv: 'VITE_WORLD_RPC_URL', fallback: 'https://worldchain-mainnet.g.alchemy.com/public' },
    APE: { name: 'ApeChain', type: 'evm', rpcEnv: 'VITE_APE_RPC_URL', fallback: 'https://apechain.calderachain.xyz/http' },
    ABSTRACT: { name: 'Abstract', type: 'evm', rpcEnv: 'VITE_ABSTRACT_RPC_URL', fallback: 'https://api.testnet.abs.xyz' },
    LENS: { name: 'Lens Network', type: 'evm', rpcEnv: 'VITE_LENS_RPC_URL', fallback: 'https://rpc.lens.dev' },

    // --- Non-EVM (Need Adapters) ---
    APTOS: { name: 'Aptos', type: 'aptos', rpcEnv: 'VITE_APTOS_RPC_URL', fallback: 'https://fullnode.mainnet.aptoslabs.com' },
    SUI: { name: 'Sui', type: 'sui', rpcEnv: 'VITE_SUI_RPC_URL', fallback: 'https://fullnode.mainnet.sui.io:443' },
    TRON: { name: 'Tron', type: 'tron', rpcEnv: 'VITE_TRON_RPC_URL', fallback: 'https://api.trongrid.io' },
    STARKNET: { name: 'Starknet', type: 'starknet', rpcEnv: 'VITE_STARKNET_RPC_URL', fallback: 'https://free-rpc.nethermind.io/mainnet-juno' },
    SEI: { name: 'Sei', type: 'evm', rpcEnv: 'VITE_SEI_RPC_URL', fallback: 'https://evm-rpc.sei-apis.com' },
};
