import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';
import { clsx } from 'clsx';

export const RefreshButton = ({ onClick, loading, error }) => {
    return (
        <motion.button
            onClick={onClick}
            disabled={loading}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
            className={clsx(
                "p-3 md:p-5 rounded-full border transition-all duration-300 group",
                "bg-transparent hover:bg-gray-900 border-gray-800 hover:border-gray-600",
                error ? "border-red-900 hover:bg-red-950" : ""
            )}
            title="Refresh Speed"
        >
            <RefreshCw
                size={24}
                className={clsx(
                    "transition-colors",
                    error ? "text-red-500" : "text-gray-500 group-hover:text-white",
                    loading && "animate-spin"
                )}
            />
        </motion.button>
    );
};
