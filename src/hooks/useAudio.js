import { useCallback } from 'react';

export const useAudio = () => {
    const playNote = useCallback((index) => {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        if (!AudioContext) return;

        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        // Frecuencias de una escala pentatónica mayor (C, D, E, G, A)
        const frequencies = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];

        osc.type = 'sine'; // Sonido suave y puro
        osc.frequency.value = frequencies[index % frequencies.length];

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start();
        // Efecto de "Campana" espacial (Fade out)
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.5);
        osc.stop(ctx.currentTime + 1.5);
    }, []);

    return { playNote };
};