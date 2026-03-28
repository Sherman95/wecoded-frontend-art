# 🌌 The Equity Pulse

> A gamified, interactive tech-art experience built for the **[2026 WeCoded Challenge](https://dev.to/challenges/wecoded-2026) (Frontend Art: Gender Equity)**.

[![Live Demo](https://img.shields.io/badge/Live_Demo-Play_Now-22d3ee?style=for-the-badge)](https://Sherman95.github.io/wecoded-frontend-art/)
[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat-square&logo=react)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646CFF?style=flat-square&logo=vite)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-38B2AC?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=flat-square&logo=framer)](https://www.framer.com/motion/)

## 🎨 The Concept

**The Equity Pulse** represents gender equity not as a static painting, but as an interactive, dynamic system that requires human action to find alignment.

It starts with a cinematic question: *"Technology changed the world. But who wrote the code?"* Initially, the canvas is filled with chaotic programming symbols (`{`, `<`, `/`, `0`, `1`), representing the raw, fragmented state of the tech industry. When the user interacts with the system, the chaos melts into glowing nodes that align to form the **"=" (equals)** symbol. 

This piece goes beyond visual art—it's a **gamified discovery experience** honoring the historical collaborations between men and women that shaped modern technology.

## ✨ Key Features

* **Cinematic & Narrative Progression:** An evolving story unfolds as you discover nodes, guided by a live "Gender Equity Index" progress bar.
* **The Constellation of Collaboration:** Hovering over bright yellow nodes reveals real historical milestones (from Apollo 11's flight software to the ARM architecture). As you discover them, laser-like SVG lines connect the nodes.
* **Visual Climax:** Reaching 100% discovery triggers a system-wide alignment, transforming all data nodes into a synchronized, glowing cyan state.
* **Multisensory Feedback:** * **Audio:** Uncovering a story triggers a generative pentatonic chime (Web Audio API).
  * **Haptics:** Mobile users experience subtle device vibrations (`navigator.vibrate`) upon discovery.
* **Interactive Physics:** Particles drift in chaos and snap into formation. Once aligned, users can grab and drag nodes, which snap back elastically to their origin.
* **Accessibility (A11y) First:** Includes a dedicated toggle to disable parallax, pulsing animations, and reduce motion for users with sensory sensitivities. Keyboard navigation is fully supported.

## 🚀 Architecture & Performance

This project was built with a Senior-level approach to performance, ensuring a buttery-smooth 60fps experience:

* **`React.memo`:** Individual particles are memoized to prevent unnecessary re-renders.
* **`requestAnimationFrame`:** Mouse parallax tracking is throttled to sync perfectly with the monitor's refresh rate.
* **Hardware Acceleration:** Critical animations utilize `will-change: transform` to offload rendering to the GPU.

## 🛠️ Tech Stack

* **Core:** React 19 + Vite
* **Styling:** Tailwind CSS v4 (Glassmorphism & Glow effects)
* **Animation Engine:** Framer Motion (Springs, Drag constraints, Presence)
* **Icons:** Lucide React
* **Deployment:** GitHub Pages (`gh-pages`)

## 💻 Local Setup

1. Clone the repository:
   ```bash
   git clone [https://github.com/Sherman95/wecoded-frontend-art.git](https://github.com/Sherman95/wecoded-frontend-art.git)