import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const TopLoadingBar = () => {
    const location = useLocation();
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        // Trigger loading animation on route change
        setIsLoading(true);
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500); // Animation duration

        return () => clearTimeout(timer);
    }, [location]);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ width: '0%', opacity: 1 }}
                    animate={{ width: '100%', opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        height: '3px',
                        background: 'var(--accent-emerald)',
                        zIndex: 9999,
                        boxShadow: '0 0 10px var(--accent-emerald)'
                    }}
                />
            )}
        </AnimatePresence>
    );
};

export default TopLoadingBar;
