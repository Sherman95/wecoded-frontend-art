export const COLLABORATIONS = {
    2: { title: "Apollo 11 Flight Software", people: "Margaret Hamilton & Hal Laning", desc: "Pioneered modern software engineering and asynchronous systems that took humanity to the moon." },
    10: { title: "ARM Architecture", people: "Sophie Wilson & Steve Furber", desc: "Together they designed the microarchitecture that currently powers 99% of the world's smartphones." },
    18: { title: "ENIAC Development", people: "The ENIAC 6 (Women) & Mauchly/Eckert", desc: "Men built the hardware, but these six brilliant women invented the first programming techniques to make it work." },
    25: { title: "COBOL Language", people: "Grace Hopper & Howard Bromberg", desc: "Led a diverse committee to create the first universal business computer language, still in use today." },
    35: { title: "Unix System", people: "Lorinda Cherry, Ken Thompson & Dennis Ritchie", desc: "While Thompson and Ritchie built the OS, Cherry created critical text processing and math tools (bc, dc) for early Unix." },
    42: { title: "Spanning Tree Protocol", people: "Radia Perlman & Network Engineers", desc: "Perlman invented the algorithm that prevents network loops, fundamentally making the modern Internet possible." },
    50: { title: "The Analytical Engine", people: "Ada Lovelace & Charles Babbage", desc: "Babbage built the machine, but Lovelace wrote the first algorithm, seeing its potential beyond mere calculation." },
    55: { title: "Modern Search Engines", people: "Karen Spärck Jones & IR Researchers", desc: "Her concept of IDF laid the mathematical foundation for Google and modern search." }
};

export const TOTAL_STORIES = Object.keys(COLLABORATIONS).length;

// Utilidad matemática para calcular la posición exacta de cada nodo en el símbolo "="
export const getAlignedPosition = (index) => ({
    x: (index % 30) * 12 - 174,
    y: index < 30 ? -25 : 25
});