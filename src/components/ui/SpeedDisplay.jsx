import CountUp from 'react-countup';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const SpeedDisplay = ({ speed, loading, error }) => {
    const getTextColor = () => {
        if (error) return 'text-red-500';
        if (!loading && speed > 0) return 'text-green-500';
        return 'text-white';
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className={twMerge(
                "font-bold leading-none tracking-tighter transition-colors duration-500",
                "drop-shadow-[0_0_15px_rgba(74,222,128,0.1)]", // Subtle base glow
                // Responsive font sizes: large and crisp
                "text-[5rem] md:text-[7rem] lg:text-[9rem]",
                getTextColor()
            )}
            style={{
                fontFeatureSettings: '"tnum" on, "zero" on', // Tabular numbers + slashed zero
                textShadow: !loading && speed > 0 ? '0 0 40px rgba(74, 222, 128, 0.3)' : 'none'
            }}
        >
            {loading ? (
                <span className="animate-pulse text-gray-800">...</span>
            ) : (
                <CountUp
                    start={0}
                    end={speed}
                    duration={2}
                    separator=","
                    preserveValue={true} // Smoother updates if refetching
                />
            )}
        </motion.div>
    );
};
