import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { clsx } from 'clsx';

export const NetworkSelector = ({ networks, currentNet, onSelect, disabled }) => {
    const [isOpen, setIsOpen] = useState(false);
    const containerRef = useRef(null);

    // Close on click outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleOpen = () => {
        if (!disabled) setIsOpen(!isOpen);
    };

    const handleSelect = (network) => {
        onSelect(network);
        setIsOpen(false);
    };

    return (
        <div className="relative z-50" ref={containerRef}>
            {/* Trigger Button */}
            <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={toggleOpen}
                disabled={disabled}
                className={clsx(
                    "flex items-center gap-3 px-6 py-3 rounded-xl border backdrop-blur-md transition-all duration-300",
                    "bg-white/5 border-white/10 hover:bg-white/10 hover:border-green-500/50",
                    isOpen ? "border-green-500/50 ring-2 ring-green-500/20" : "",
                    disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"
                )}
            >
                <div className="flex flex-col items-start text-left">
                    <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Network</span>
                    <span className="text-sm md:text-base font-semibold text-white">{currentNet.name}</span>
                </div>
                <ChevronDown
                    size={20}
                    className={clsx("text-gray-400 transition-transform duration-300", isOpen && "rotate-180")}
                />
            </motion.button>

            {/* Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute bottom-full mb-2 left-0 w-64 max-h-[60vh] overflow-y-auto 
                                   bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl shadow-black/50 p-2 scrollbar-hide"
                    >
                        {Object.values(networks).map((net) => (
                            <button
                                key={net.name}
                                onClick={() => handleSelect(net)}
                                className={clsx(
                                    "w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors group",
                                    currentNet.name === net.name
                                        ? "bg-green-500/10 text-green-400"
                                        : "text-gray-400 hover:bg-white/5 hover:text-white"
                                )}
                            >
                                <span className="font-medium">{net.name}</span>
                                {currentNet.name === net.name && (
                                    <Check size={16} className="text-green-500" />
                                )}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

