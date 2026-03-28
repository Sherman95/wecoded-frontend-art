import { useState } from 'react';
import { motion } from 'framer-motion';

const EquityArt = () => {
    const [isEquity, setIsEquity] = useState(false);
    // Creamos 60 partículas
    const particles = Array.from({ length: 60 });

    return (
        <div
            className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden cursor-pointer selection:bg-transparent"
            onClick={() => setIsEquity(!isEquity)}
        >
            <div className="absolute top-12 text-slate-400 font-mono text-sm uppercase tracking-widest animate-pulse z-10 pointer-events-none">
                {isEquity ? "Equity Achieved" : "Click to Align the System"}
            </div>

            {particles.map((_, i) => (
                <motion.div
                    key={i}
                    initial={false}
                    animate={isEquity ? {
                        // Estado 2: Forman el símbolo de igual (=)
                        x: (i % 30) * 12 - 174,
                        y: i < 30 ? -25 : 25,
                        rotate: 0,
                        borderRadius: "4px",
                        scale: 1.2,
                        backgroundColor: "#a78bfa", // Violeta suave
                        boxShadow: "0 0 15px 2px rgba(167, 139, 250, 0.4)"
                    } : {
                        // Estado 1: Caos / Flotando libremente
                        x: (Math.random() - 0.5) * window.innerWidth * 0.8,
                        y: (Math.random() - 0.5) * window.innerHeight * 0.8,
                        rotate: Math.random() * 360,
                        borderRadius: "50%",
                        scale: Math.random() * 1.5 + 0.5,
                        backgroundColor: i % 2 === 0 ? "#818cf8" : "#22d3ee",
                        boxShadow: "0 0 0px 0px rgba(0,0,0,0)"
                    }}
                    transition={{
                        type: "spring",
                        stiffness: 40,
                        damping: 15,
                        delay: isEquity ? i * 0.005 : Math.random() * 0.2
                    }}
                    className="absolute w-3 h-3"
                />
            ))}

            <footer className="absolute bottom-8 text-slate-600 text-xs font-light pointer-events-none">
                Built for WeCoded Challenge 2026 • Ronald Azuero
            </footer>
        </div>
    );
};

export default EquityArt;