import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Accessibility, Sparkles } from 'lucide-react';
import { COLLABORATIONS, TOTAL_STORIES, getAlignedPosition } from './data/history';
import { useAudio } from './hooks/useAudio';

const CODE_SYMBOLS = ['{', '}', '<', '>', '/', '*', ';', '0', '1', '=>', '||', '&&'];

// Textos narrativos basados en el progreso
const getNarrativeText = (discoveredCount) => {
    if (discoveredCount === 0) return "Seek the bright nodes to align the system.";
    if (discoveredCount <= 3) return "Technology was never built alone...";
    if (discoveredCount <= 6) return "Behind every breakthrough, there are invisible collaborations.";
    return "Equity emerges through true collaboration.";
};

const Particle = React.memo(({
    p, isEquity, hasData, isDiscovered, reducedMotion, mousePos, onHover, isComplete
}) => {
    const alignedPos = getAlignedPosition(p.id);
    const parallaxX = (isEquity && !reducedMotion) ? mousePos.x * (hasData ? -8 : 8) : 0;
    const parallaxY = (isEquity && !reducedMotion) ? mousePos.y * (hasData ? -8 : 8) : 0;

    // Si está completo (100%), todos los nodos de datos brillan en cian
    const finalColor = isComplete && hasData ? "#22d3ee" : (hasData ? (isDiscovered ? "#22d3ee" : "#fde047") : "#a78bfa");
    const finalShadow = isComplete && hasData ? "0 0 25px 8px rgba(34, 211, 238, 0.6)" : (hasData ? (isDiscovered ? "0 0 15px 2px rgba(34, 211, 238, 0.4)" : "0 0 20px 5px rgba(253, 224, 71, 0.6)") : "0 0 15px 2px rgba(167, 139, 250, 0.2)");

    return (
        <motion.div
            drag={isEquity}
            dragSnapToOrigin={true}
            dragElastic={0.2}
            onMouseEnter={() => onHover(p.id)}
            onClick={(e) => { if (hasData && isEquity) { e.stopPropagation(); onHover(p.id); } }}
            animate={isEquity ? {
                x: alignedPos.x + parallaxX,
                y: alignedPos.y + parallaxY,
                rotate: 0,
                borderRadius: hasData ? "2px" : "6px",
                scale: isComplete && hasData ? [1.5, 1.8, 1.5] : (hasData && !isDiscovered && !reducedMotion ? [1.5, 1.8, 1.5] : (hasData ? 1.8 : 1.2)),
                backgroundColor: finalColor,
                boxShadow: finalShadow,
                color: "transparent",
                cursor: isEquity ? "grab" : "pointer",
                zIndex: hasData ? 20 : 1
            } : {
                x: p.chaosX,
                y: p.chaosY,
                rotate: p.chaosRot,
                borderRadius: "0%",
                scale: p.chaosScale,
                backgroundColor: "transparent",
                boxShadow: "0 0 0px 0px rgba(0,0,0,0)",
                color: p.id % 2 === 0 ? "#818cf8" : "#22d3ee",
                cursor: "pointer",
                zIndex: 1
            }}
            whileDrag={{ scale: 3, zIndex: 50, boxShadow: "0 0 30px 10px rgba(255,255,255,0.3)" }}
            transition={(hasData && !isDiscovered && isEquity && !reducedMotion) || (isComplete && hasData && !reducedMotion) ? { scale: { repeat: Infinity, duration: 1.5 } } : { type: "spring", stiffness: 50, damping: 15 }}
            className="absolute flex items-center justify-center font-mono text-xs font-bold select-none"
            style={{ width: isEquity ? '12px' : '20px', height: isEquity ? '12px' : '20px', willChange: 'transform, background-color' }}
        >
            {!isEquity && p.symbol}
        </motion.div>
    );
});

const EquityArt = () => {
    const [showIntro, setShowIntro] = useState(true); // Pantalla de inicio
    const [isEquity, setIsEquity] = useState(false);
    const [activeInfo, setActiveInfo] = useState(null);
    const [discovered, setDiscovered] = useState([]);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [ripples, setRipples] = useState([]);
    const [reducedMotion, setReducedMotion] = useState(false);

    const { playNote } = useAudio();

    const particlesData = useMemo(() => {
        return Array.from({ length: 60 }).map((_, i) => ({
            id: i,
            symbol: CODE_SYMBOLS[i % CODE_SYMBOLS.length],
            chaosX: (Math.random() - 0.5) * window.innerWidth * 0.8,
            chaosY: (Math.random() - 0.5) * window.innerHeight * 0.8,
            chaosRot: Math.random() * 360,
            chaosScale: Math.random() * 1.5 + 0.8,
        }));
    }, []);

    useEffect(() => {
        let ticking = false;
        const handleKeyDown = (e) => {
            if (e.code === 'Space' || e.code === 'Enter') {
                if (showIntro) setShowIntro(false);
                else handleScreenClick({ clientX: window.innerWidth / 2, clientY: window.innerHeight / 2 });
            }
        };

        const handleMouseMove = (e) => {
            if (!reducedMotion && !ticking && !showIntro) {
                window.requestAnimationFrame(() => {
                    setMousePos({ x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 });
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, [reducedMotion, showIntro]);

    const handleScreenClick = useCallback((e) => {
        if (showIntro) {
            setShowIntro(false);
            return;
        }

        if (!isEquity) {
            const newRipple = { id: Date.now(), x: e.clientX, y: e.clientY };
            setRipples(prev => [...prev, newRipple]);
            setTimeout(() => setRipples(prev => prev.filter(r => r.id !== newRipple.id)), 1000);
        }
        setIsEquity(prev => {
            if (prev) setActiveInfo(null);
            return !prev;
        });
    }, [isEquity, showIntro]);

    const handleParticleHover = useCallback((index) => {
        if (isEquity && COLLABORATIONS[index]) {
            setActiveInfo(COLLABORATIONS[index]);
            setDiscovered(prev => {
                if (!prev.includes(index)) {
                    if (!reducedMotion) playNote(prev.length);
                    // HAPTIC FEEDBACK (Vibración en móviles)
                    if (window.navigator && window.navigator.vibrate) {
                        window.navigator.vibrate(40);
                    }
                    return [...prev, index];
                }
                return prev;
            });
        }
    }, [isEquity, playNote, reducedMotion]);

    const isComplete = discovered.length === TOTAL_STORIES;
    const equityIndex = Math.round((discovered.length / TOTAL_STORIES) * 100);

    return (
        <div
            className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden selection:bg-transparent bg-[#020617]"
            onClick={handleScreenClick}
        >
            {/* 1. INTRO CINEMATOGRÁFICO */}
            <AnimatePresence>
                {showIntro && (
                    <motion.div
                        initial={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }}
                        className="absolute inset-0 z-[100] bg-[#020617] flex flex-col items-center justify-center cursor-pointer"
                    >
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }}
                            className="text-slate-300 font-mono text-xl md:text-2xl font-light tracking-wide text-center px-6"
                        >
                            Technology changed the world.<br /><span className="text-cyan-400 mt-2 block font-bold">But who wrote the code?</span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1, repeat: Infinity, repeatType: "reverse" }}
                            className="absolute bottom-20 text-slate-500 font-mono text-xs uppercase tracking-widest"
                        >
                            Click to initiate system
                        </motion.p>
                    </motion.div>
                )}
            </AnimatePresence>

            <button onClick={(e) => { e.stopPropagation(); setReducedMotion(!reducedMotion); }} className="absolute top-6 right-6 z-50 p-3 rounded-full bg-slate-800/50 border border-slate-700 text-slate-400 hover:text-cyan-400 hover:bg-slate-800 transition-all backdrop-blur-md" title="Toggle Reduced Motion">
                {reducedMotion ? <Accessibility size={20} className="text-violet-400" /> : <Sparkles size={20} />}
            </button>

            <AnimatePresence>
                {ripples.map(r => (
                    <motion.div key={r.id} initial={{ top: r.y, left: r.x, scale: 0, opacity: 0.5 }} animate={{ scale: 15, opacity: 0 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease: "easeOut" }} className="absolute w-32 h-32 bg-cyan-400/20 rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 z-0 border border-cyan-400/50" />
                ))}
            </AnimatePresence>

            <svg className="absolute w-full h-full pointer-events-none z-0" style={{ transform: 'translate(50%, 50%)', overflow: 'visible' }}>
                {isEquity && discovered.map((particleIndex, idx) => {
                    if (idx === 0) return null;
                    const prevPos = getAlignedPosition(discovered[idx - 1]);
                    const currPos = getAlignedPosition(particleIndex);
                    return (
                        <motion.line key={`line-${idx}`} x1={prevPos.x} y1={prevPos.y} x2={currPos.x} y2={currPos.y} stroke="rgba(34, 211, 238, 0.5)" strokeWidth="1.5" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: reducedMotion ? 0.1 : 0.8, ease: "easeInOut" }} />
                    );
                })}
            </svg>

            {/* TRACKER Y NARRATIVA */}
            <AnimatePresence>
                {isEquity && (
                    <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="absolute top-8 flex flex-col items-center z-10 pointer-events-none">
                        <div className={`font-mono text-sm font-bold uppercase tracking-[0.2em] mb-2 ${isComplete ? 'text-cyan-400 shadow-cyan-400 drop-shadow-lg' : 'text-slate-400'}`}>
                            {isComplete ? "SYSTEM ALIGNED" : `Gender Equity Index: ${equityIndex}%`}
                        </div>
                        <div className="flex items-center gap-3 bg-slate-900/50 px-4 py-2 rounded-full border border-slate-800 backdrop-blur-sm shadow-xl mb-3">
                            <div className="w-48 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <motion.div className="h-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" animate={{ width: `${equityIndex}%` }} transition={{ duration: 0.5 }} />
                            </div>
                        </div>
                        {/* Mensaje Narrativo Evolutivo */}
                        <motion.div
                            key={discovered.length}
                            initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className={`text-xs font-mono tracking-wide max-w-xs text-center ${isComplete ? 'text-cyan-300 font-bold' : 'text-slate-500'}`}
                        >
                            {getNarrativeText(discovered.length)}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {particlesData.map((p) => (
                <Particle
                    key={p.id} p={p} isEquity={isEquity} hasData={!!COLLABORATIONS[p.id]} isDiscovered={discovered.includes(p.id)} reducedMotion={reducedMotion} mousePos={mousePos} onHover={handleParticleHover} isComplete={isComplete}
                />
            ))}

            <AnimatePresence>
                {activeInfo && isEquity && (
                    <motion.div initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} className="absolute bottom-24 w-11/12 max-w-md p-6 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-slate-700/50 shadow-2xl pointer-events-none z-30">
                        <h3 className="text-cyan-300 font-bold text-lg mb-1">{activeInfo.title}</h3>
                        <h4 className="text-violet-300 font-mono text-xs mb-3 uppercase tracking-wide">{activeInfo.people}</h4>
                        <p className="text-slate-300 text-sm leading-relaxed">{activeInfo.desc}</p>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="absolute bottom-4 text-slate-600 text-xs font-light pointer-events-none">
                Built for WeCoded Challenge 2026 • Ronald Azuero
            </footer>
        </div>
    );
};

export default EquityArt;