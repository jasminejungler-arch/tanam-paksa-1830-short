import React from "react";
import { staticFile } from "remotion";
import { SERIF } from "./fonts";
import type { PropIcon } from "./types";

const INK = "#161616";

// All icons are drawn around (0,0) with their base at y=0, about 120px tall at size 1.
export const Icon: React.FC<{ icon: PropIcon; frame: number }> = ({ icon, frame }) => {
  switch (icon) {
    case "nutmeg": {
      const pulse = 1 + Math.sin(frame * 0.25) * 0.06;
      return (
        <g transform={`scale(${pulse})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={-56} r={62} fill="#FFE14D" opacity={0.22} stroke="none" />
          {/* Cracked outer golden-peach husk */}
          <path d="M -42 -26 Q -52 -90 0 -106 Q 52 -90 42 -26 Q 28 0 0 0 Q -28 0 -42 -26 Z" fill="#e6b85c" />
          {/* Inner glossy brown nutmeg seed + crimson mace web */}
          <ellipse cx={0} cy={-50} rx={28} ry={34} fill="#7a3e18" />
          <path d="M -18 -64 Q 0 -78 18 -64 Q 8 -48 18 -34 Q 0 -22 -18 -34 Q -8 -48 -18 -64 Z" fill="#c92828" strokeWidth={2.5} />
          <ellipse cx={-6} cy={-56} rx={6} ry={10} fill="#a86234" stroke="none" opacity={0.5} />
        </g>
      );
    }
    case "stump":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -48 0 L -36 -54 L 36 -54 L 48 0 Z" fill="#7a4c28" />
          <ellipse cx={0} cy={-54} rx={36} ry={13} fill="#e0c28e" />
          <ellipse cx={0} cy={-54} rx={22} ry={7} fill="none" stroke="#9e7442" strokeWidth={2.5} />
          {/* Axe wedged in stump */}
          <g transform="translate(12 -58) rotate(24)">
            <rect x={-4} y={-68} width={9} height={74} rx={3} fill="#6b401e" />
            <path d="M -4 -8 L -34 -22 Q -38 2 -14 14 L 2 4 Z" fill="#cfd8e0" />
          </g>
        </g>
      );
    case "sprout":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={-64} r={54} fill="#8ef078" opacity={0.22} stroke="none" />
          <path d="M -28 0 L -36 -40 L 36 -40 L 28 0 Z" fill="#a86234" />
          <path d="M 0 -40 L 0 -92" stroke="#2d7a28" strokeWidth={7} strokeLinecap="round" />
          <path d="M 0 -64 Q -46 -94 -34 -50 Q -14 -48 0 -64 Z" fill="#4cb038" />
          <path d="M 0 -78 Q 48 -106 36 -60 Q 16 -58 0 -78 Z" fill="#68cf4c" />
        </g>
      );
    case "skyline":
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          <rect x={-62} y={-64} width={28} height={64} fill="#3c5678" />
          <rect x={-32} y={-106} width={30} height={106} fill="#4d6f98" />
          <path d="M -17 -106 L -17 -134" stroke="#e8c860" strokeWidth={4} />
          <rect x={0} y={-124} width={32} height={124} fill="#5e86b2" />
          <polygon points="0,-124 16,-146 32,-124" fill="#7aa4d0" />
          <rect x={34} y={-80} width={28} height={80} fill="#364e6e" />
          {/* Glowing skyscraper windows */}
          {[-54, -24, 8, 42].map((wx, i) =>
            [-18, -36, -54, -72].map((wy, j) => (
              <rect key={`${i}_${j}`} x={wx} y={wy} width={10} height={8} fill="#FFE885" stroke="none" opacity={j < (i === 2 ? 4 : i === 1 ? 3 : 2) ? 0.9 : 0} />
            ))
          )}
        </g>
      );
    case "candi":
      // Authentic Javanese terracotta-brick stepped Candi / Majapahit temple gateway
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-64} y={-22} width={128} height={22} fill="#a84e32" />
          <rect x={-52} y={-56} width={104} height={34} fill="#c25e3c" />
          <rect x={-38} y={-86} width={76} height={30} fill="#b55436" />
          <path d="M -26 -86 L -18 -116 L 18 -116 L 26 -86 Z" fill="#c25e3c" />
          <path d="M -12 -116 L 0 -142 L 12 -116 Z" fill="#E8B838" />
          {/* Dark doorway */}
          <path d="M -16 0 L -16 -36 Q 0 -52 16 -36 L 16 0 Z" fill="#2e1810" />
          {/* Gold cornice trim */}
          <line x1={-56} y1={-56} x2={56} y2={-56} stroke="#E8B838" strokeWidth={4} />
        </g>
      );
    case "chest":
      // Wooden Javanese royal tribute chest overflowing with gold
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-52} y={-54} width={104} height={54} rx={6} fill="#7a4822" />
          <path d="M -56 -54 Q 0 -92 56 -54 Z" fill="#9a5c2c" />
          <ellipse cx={-16} cy={-56} rx={16} ry={10} fill="#F2C230" />
          <ellipse cx={14} cy={-58} rx={18} ry={11} fill="#FFE14D" />
          <rect x={-52} y={-32} width={104} height={10} fill="#E8B838" />
          <rect x={-10} y={-40} width={20} height={24} rx={3} fill="#F2C230" />
        </g>
      );
    case "city":
    case "capital":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-58} y={-56} width={36} height={56} fill="#e9dcc0" />
          <path d="M -64 -56 L -40 -82 L -16 -56 Z" fill="#b5523b" />
          <rect x={-18} y={-94} width={40} height={94} fill="#f2e6cc" />
          <path d="M -24 -94 L 2 -126 L 28 -94 Z" fill="#b5523b" />
          <rect x={24} y={-62} width={36} height={62} fill="#e9dcc0" />
          <path d="M 18 -62 L 42 -88 L 66 -62 Z" fill="#b5523b" />
          <rect x={-6} y={-60} width={14} height={22} fill="#3a6aa8" strokeWidth={2} />
          {icon === "capital" && <path d="M 2 -126 L 2 -156 L 30 -147 L 2 -138" fill="#F2C230" />}
        </g>
      );
    case "castle":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round" fill="#c7c0b2">
          <path d="M -70 0 L -70 -70 L -56 -70 L -56 -60 L -42 -60 L -42 -70 L -28 -70 L -28 -50 L 28 -50 L 28 -70 L 42 -70 L 42 -60 L 56 -60 L 56 -70 L 70 -70 L 70 0 Z" />
          <rect x={-22} y={-110} width={44} height={60} />
          <path d="M -14 0 L -14 -26 Q 0 -42 14 -26 L 14 0 Z" fill="#5b3a1e" />
          <path d="M 0 -110 L 0 -140 L 26 -132 L 0 -124" fill="#c62828" />
        </g>
      );
    case "battle": {
      const s = 1 + Math.sin(frame * 0.55) * 0.08;
      const rot = Math.sin(frame * 0.35) * 6;
      return (
        <g transform={`scale(${s})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Expanding smoke puffs */}
          <circle cx={-54} cy={-26} r={22 + (frame % 12)} fill="#ddd4c2" opacity={0.55} stroke="none" />
          <circle cx={56} cy={-34} r={18 + ((frame + 5) % 12)} fill="#ddd4c2" opacity={0.55} stroke="none" />
          <g transform={`rotate(${rot} 0 -54)`}>
            <path d="M 0 -126 L 20 -80 L 66 -98 L 44 -56 L 84 -40 L 38 -24 L 48 4 L 0 -16 L -48 4 L -38 -24 L -84 -40 L -44 -56 L -66 -98 L -20 -80 Z" fill="#ff7b1c" />
            <path d="M 0 -88 L 12 -62 L 38 -68 L 24 -44 L 44 -34 L 16 -26 L 0 -14 L -16 -26 L -44 -34 L -24 -44 L -38 -68 L -12 -62 Z" fill="#ffe14d" strokeWidth={2.5} />
          </g>
          {/* Animated clashing blades */}
          <g transform={`translate(0 -56) rotate(${Math.sin(frame * 0.7) * 8})`}>
            <path d="M -32 -32 L 32 32 M 32 -32 L -32 32" stroke="#eef3f8" strokeWidth={10} strokeLinecap="round" />
            <path d="M -32 -32 L 32 32 M 32 -32 L -32 32" stroke={INK} strokeWidth={3.5} strokeLinecap="round" />
          </g>
        </g>
      );
    }
    case "fire":
    case "bomb": {
      const flick = Math.sin(frame * 0.7) * 0.09;
      return (
        <g transform={`scale(${1 + flick} ${1 - flick * 0.5})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M 0 -122 Q 44 -86 38 -36 Q 36 0 0 0 Q -36 0 -38 -36 Q -44 -86 0 -122 Z" fill="#e84a1c" />
          <path d="M 0 -92 Q 26 -64 22 -24 Q 20 0 0 0 Q -20 0 -22 -24 Q -26 -64 0 -92 Z" fill="#ff9f1c" strokeWidth={3} />
          <path d="M 0 -58 Q 14 -38 10 -12 Q 8 0 0 0 Q -8 0 -10 -12 Q -14 -38 0 -58 Z" fill="#fff07a" stroke="none" />
          {/* Rising embers */}
          <circle cx={-16 + Math.sin(frame * 0.3) * 8} cy={-128 - (frame % 24)} r={4} fill="#ffe14d" stroke="none" />
          <circle cx={18 + Math.cos(frame * 0.25) * 8} cy={-114 - ((frame + 12) % 24)} r={3.5} fill="#ff9f1c" stroke="none" />
        </g>
      );
    }
    case "skull":
      return (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -40 -50 Q -40 -110 0 -110 Q 40 -110 40 -50 Q 40 -30 24 -26 L 24 -6 L -24 -6 L -24 -26 Q -40 -30 -40 -50 Z" fill="#f4f1e8" />
          <circle cx={-15} cy={-60} r={11} fill={INK} />
          <circle cx={15} cy={-60} r={11} fill={INK} />
          <path d="M -10 -24 L -10 -6 M 0 -24 L 0 -6 M 10 -24 L 10 -6" strokeWidth={3} />
        </g>
      );
    case "coins":
    case "gold":
      return (
        <g stroke={INK} strokeWidth={4}>
          {[[-40, 0], [0, 0], [40, 0], [-20, -22], [20, -22], [0, -44]].map(([x, y], i) => (
            <g key={i}>
              <ellipse cx={x} cy={y - 8} rx={26} ry={12} fill="#c9971f" />
              <ellipse cx={x} cy={y - 16} rx={26} ry={12} fill="#F2C230" />
            </g>
          ))}
          <path d="M -10 -86 L -4 -74 L 8 -72 L -2 -64 L 2 -52 L -10 -60 L -22 -52 L -18 -64 L -28 -72 L -16 -74 Z" fill="#fff8c4" strokeWidth={2} />
        </g>
      );
    case "moneybag":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -48 0 Q -62 -70 -18 -88 L -26 -110 L 26 -110 L 18 -88 Q 62 -70 48 0 Z" fill="#c9a25a" />
          <circle cx={0} cy={-44} r={18} fill="#F2C230" strokeWidth={3} />
        </g>
      );
    case "crown":
      return <path d="M -54 0 L -58 -74 L -26 -42 L 0 -92 L 26 -42 L 58 -74 L 54 0 Z" fill="#F2C230" stroke={INK} strokeWidth={5} strokeLinejoin="round" />;
    case "cannon":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-70} y={-62} width={110} height={30} rx={14} fill="#3b3b3b" transform="rotate(-14 -20 -46)" />
          <circle cx={-6} cy={-20} r={20} fill="#7a5230" />
          <circle cx={-6} cy={-20} r={6} fill={INK} />
        </g>
      );
    case "tent":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -70 0 L 0 -100 L 70 0 Z" fill="#e9dcc0" />
          <path d="M -16 0 L 0 -40 L 16 0 Z" fill="#5b3a1e" />
          <path d="M 0 -100 L 0 -126 L 22 -118 L 0 -110" fill="#c62828" />
        </g>
      );
    case "ship":
      return <Ship sail="#f4ead0" frame={frame} />;
    case "scroll":
    case "treaty":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-44} y={-110} width={88} height={104} rx={6} fill="#f4ead0" />
          <path d="M -30 -88 L 30 -88 M -30 -70 L 26 -70 M -30 -52 L 20 -52" strokeOpacity={0.5} strokeWidth={4} />
          {icon === "treaty" && <circle cx={22} cy={-26} r={14} fill="#c62828" />}
        </g>
      );
    case "church":
    case "mosque":
      return icon === "church" ? (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <rect x={-40} y={-70} width={80} height={70} fill="#efe3c8" />
          <path d="M -46 -70 L 0 -104 L 46 -70 Z" fill="#9b4a35" />
          <rect x={-6} y={-140} width={12} height={40} fill={INK} />
          <rect x={-18} y={-128} width={36} height={10} fill={INK} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-46} y={-60} width={92} height={60} fill="#efe3c8" />
          <path d="M -32 -60 Q -32 -112 0 -116 Q 32 -112 32 -60 Z" fill="#3a8a6a" />
          <rect x={52} y={-130} width={14} height={130} fill="#efe3c8" />
        </g>
      );
    case "pyramid":
      return <path d="M -80 0 L 0 -110 L 80 0 Z" fill="#d9b36c" stroke={INK} strokeWidth={4} strokeLinejoin="round" />;
    case "tree":
      return (
        <g stroke={INK} strokeWidth={4}>
          <rect x={-9} y={-44} width={18} height={44} fill="#6b4423" />
          <circle cx={-24} cy={-66} r={28} fill="#3f7c28" />
          <circle cx={24} cy={-64} r={26} fill="#46852a" />
          <circle cx={0} cy={-86} r={34} fill="#529430" />
        </g>
      );
    case "mountain":
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <path d="M -90 0 L -20 -110 L 50 0 Z" fill="#8f7d62" />
          <path d="M -20 -110 L -40 -78 L -20 -86 L 0 -78 Z" fill="#fff" />
        </g>
      );
    case "wheat":
      return (
        <g stroke={INK} strokeWidth={3} fill="#e8b84a">
          {[-24, 0, 24].map((x) => (
            <g key={x}>
              <path d={`M ${x} 0 L ${x} -90`} />
              {[0, 1, 2, 3].map((k) => <ellipse key={k} cx={x} cy={-90 + k * 16} rx={9} ry={7} />)}
            </g>
          ))}
        </g>
      );
    case "barrel":
    case "sugar":
      return icon === "barrel" ? (
        <g stroke={INK} strokeWidth={4}>
          <path d="M -36 0 Q -46 -50 -36 -100 L 36 -100 Q 46 -50 36 0 Z" fill="#9a6a3a" />
          <path d="M -42 -30 L 42 -30 M -42 -70 L 42 -70" strokeWidth={6} />
        </g>
      ) : (
        <g stroke={INK} strokeWidth={3} fill="#fbfbf6">
          <rect x={-50} y={-40} width={40} height={40} />
          <rect x={-10} y={-40} width={40} height={40} />
          <rect x={-30} y={-80} width={40} height={40} />
        </g>
      );
    case "check":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#3aa64a" stroke={INK} strokeWidth={5} />
          <path d="M -26 -60 L -6 -38 L 30 -82" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    case "cross":
      return (
        <g>
          <circle cx={0} cy={-60} r={56} fill="#d43a3a" stroke={INK} strokeWidth={5} />
          <path d="M -24 -84 L 24 -36 M 24 -84 L -24 -36" stroke="#fff" strokeWidth={14} strokeLinecap="round" />
        </g>
      );
    case "question":
    case "exclaim":
      return (
        <text y={-6} textAnchor="middle" fontSize={132} fontWeight={900} fontFamily={SERIF} fill="#FFE14D" stroke={INK} strokeWidth={9} paintOrder="stroke">
          {icon === "question" ? "?" : "!"}
        </text>
      );
    case "sword":
      return (
        <g transform="rotate(30)">
          <path d="M -6 -10 L -5 -120 L 0 -136 L 5 -120 L 6 -10 Z" fill="#dfe6ee" stroke={INK} strokeWidth={4} />
          <rect x={-24} y={-14} width={48} height={10} rx={3} fill="#d4a72c" stroke={INK} strokeWidth={3} />
        </g>
      );
    case "plague":
      return (
        <g stroke={INK} strokeWidth={3}>
          {[[-30, -40], [20, -70], [30, -20], [-10, -90]].map(([x, y], i) => (
            <circle key={i} cx={x + Math.sin(frame * 0.2 + i) * 4} cy={y} r={18 - i * 2} fill="#8bc34a" />
          ))}
        </g>
      );
    case "volcano": {
      const puff = Math.sin(frame * 0.28) * 6;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={-18 + puff} cy={-114} r={22} fill="#7e7a76" opacity={0.85} />
          <circle cx={14 - puff} cy={-122} r={26} fill="#66625e" opacity={0.85} />
          <path d="M -72 0 L -22 -84 L 22 -84 L 72 0 Z" fill="#5c4c42" />
          <path d="M -22 -84 Q 0 -70 22 -84 L 12 -52 L 0 -64 L -14 -50 Z" fill="#e84a1c" />
          <path d="M -10 -84 Q 0 -106 10 -84 Z" fill="#ff9f1c" stroke="none" />
        </g>
      );
    }
    case "voc_crest": {
      const pulse = 1 + Math.sin(frame * 0.18) * 0.03;
      return (
        <g transform={`scale(${pulse})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Ornate 17th-century Dutch East India Company emblem shield */}
          <path d="M -58 -116 L 58 -116 L 58 -48 Q 58 -6 0 10 Q -58 -6 -58 -48 Z" fill="#1F3E72" />
          <path d="M -48 -106 L 48 -106 L 48 -50 Q 48 -16 0 -2 Q -48 -16 -48 -50 Z" fill="#D45A1A" stroke="#E8B838" strokeWidth={3.5} />
          <rect x={-46} y={-76} width={92} height={32} fill="#F8F5EC" stroke="none" />
          <text y={-51} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={36} fill={INK} stroke="none" letterSpacing={2}>
            VOC
          </text>
          <text y={-84} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={14} fill="#FFF8DC" stroke="none">
            ANNO 1602
          </text>
        </g>
      );
    }
    case "memorial": {
      const glow = 0.65 + 0.25 * Math.sin(frame * 0.22);
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Dignified solemn stone memorial stele with warm candlelight */}
          <rect x={-52} y={-18} width={104} height={18} rx={3} fill="#5e5a54" />
          <path d="M -38 -18 L -34 -106 Q 0 -122 34 -106 L 38 -18 Z" fill="#7c7770" />
          <path d="M -22 -84 L 22 -84 M -18 -64 L 18 -64" stroke="#d8cdb6" strokeWidth={3.5} opacity={0.7} />
          {/* Warm memorial flame */}
          <circle cx={0} cy={-38} r={24} fill="#ffd56b" opacity={glow * 0.32} stroke="none" />
          <rect x={-7} y={-34} width={14} height={16} fill="#efe5cc" strokeWidth={2.5} />
          <path d="M 0 -52 Q 8 -42 0 -34 Q -8 -42 0 -52 Z" fill="#ffbe3b" strokeWidth={2} />
        </g>
      );
    }
    case "statue":
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Stone plinth + bronze figure silhouette */}
          <rect x={-44} y={-42} width={88} height={42} rx={3} fill="#9c9588" />
          <rect x={-36} y={-50} width={72} height={10} fill="#b5ae9e" />
          <path d="M -18 -50 L -14 -102 L 14 -102 L 22 -50 Z" fill="#3a5248" />
          <circle cx={0} cy={-114} r={13} fill="#3a5248" />
          <rect x={-18} y={-126} width={36} height={6} rx={2} fill="#2a3d35" />
          <rect x={-11} y={-140} width={22} height={16} rx={2} fill="#2a3d35" />
        </g>
      );
    case "treasure_ship": {
      const bob = Math.sin(frame * 0.18) * 3;
      return (
        <g transform={`translate(0 ${bob})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Monumental 15th-century Ming Baochuan (Treasure Ship) */}
          <ellipse cx={0} cy={8} rx={115} ry={10} fill="#e8f7fa" opacity={0.45} stroke="none" />
          <path d="M -110 -34 L -78 -22 L 74 -22 L 106 -52 L 94 4 L -90 4 Z" fill="#6b3719" />
          <path d="M -98 -14 L 96 -14" stroke="#E8B838" strokeWidth={5} />
          {/* Ornate high Ming stern gallery */}
          <rect x={54} y={-58} width={44} height={36} rx={3} fill="#8c2222" />
          <path d="M 50 -58 L 104 -58 L 96 -70 L 56 -70 Z" fill="#E8B838" />
          {/* 3 towering ribbed crimson Ming batten masts & sails */}
          {[-58, -6, 38].map((mx, i) => {
            const mh = i === 1 ? 156 : 124;
            return (
              <g key={i} transform={`translate(${mx} -22)`}>
                <rect x={-4} y={-mh} width={8} height={mh} fill="#462510" />
                <path d={`M -34 ${-mh + 12} Q 6 ${-mh + 4} 38 ${-mh + 22} Q 30 ${-mh * 0.5} 34 -14 L -32 -14 Q -22 ${-mh * 0.55} -34 ${-mh + 12} Z`} fill="#B82424" />
                <path d={`M -30 ${-mh + 34} L 34 ${-mh + 40} M -28 ${-mh * 0.58} L 32 ${-mh * 0.54} M -28 -36 L 32 -32`} stroke="#E8B838" strokeWidth={3} />
                <path d={`M 4 ${-mh} L 32 ${-mh + 7} L 4 ${-mh + 14}`} fill="#E8B838" />
              </g>
            );
          })}
        </g>
      );
    }
    case "caravel": {
      const bob = Math.sin(frame * 0.22 + 1.2) * 2.5;
      return (
        <g transform={`translate(0 ${bob})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Compact 15th-century European Caravel (Santa Maria / Portuguese) */}
          <ellipse cx={0} cy={6} rx={58} ry={6} fill="#e8f7fa" opacity={0.42} stroke="none" />
          <path d="M -52 -22 L -32 -14 L 30 -14 L 50 -28 L 38 4 L -40 4 Z" fill="#6b4423" />
          <rect x={-16} y={-78} width={5} height={64} fill="#462914" />
          <rect x={14} y={-64} width={5} height={50} fill="#462914" />
          {/* Main white square sail with crimson expedition cross */}
          <path d="M -38 -72 Q -10 -60 -34 -22 L 6 -22 Q 20 -52 2 -72 Z" fill="#F8F5EC" />
          <path d="M -14 -60 L -14 -34 M -26 -47 L -2 -47" stroke="#C92428" strokeWidth={5.5} />
          {/* Aft triangular lateen sail */}
          <path d="M 16 -60 L 42 -22 L 16 -22 Z" fill="#EFE8D4" />
        </g>
      );
    }
    case "pagoda":
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Iconic Semarang Klenteng Sam Po Kong crimson & gold tiered roof */}
          <rect x={-52} y={-44} width={104} height={44} fill="#F4EBD6" />
          <rect x={-44} y={-44} width={10} height={44} fill="#B82024" />
          <rect x={34} y={-44} width={10} height={44} fill="#B82024" />
          <rect x={-16} y={-34} width={32} height={34} rx={3} fill="#361810" />
          <path d="M -72 -42 Q 0 -54 72 -42 L 54 -72 L -54 -72 Z" fill="#B82024" />
          <path d="M -72 -42 Q 0 -54 72 -42" fill="none" stroke="#E8B838" strokeWidth={5} />
          <path d="M -52 -72 Q 0 -82 52 -72 L 32 -106 L -32 -106 Z" fill="#C92828" />
          <path d="M -38 -106 Q 0 -132 38 -106 Z" fill="#E8B838" />
        </g>
      );
    case "rice":
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          <circle cx={0} cy={-56} r={54} fill="#FFE675" opacity={0.22} stroke="none" />
          {[-26, -12, 0, 12, 26].map((dx, i) => (
            <g key={i}>
              <path d={`M ${dx * 0.4} 0 Q ${dx * 0.9} -52 ${dx * 1.4} -106`} fill="none" stroke="#C99722" strokeWidth={6} strokeLinecap="round" />
              {[0, 1, 2, 3].map((k) => (
                <ellipse key={k} cx={dx * 1.25 + (k % 2 ? 7 : -7)} cy={-106 + k * 14} rx={8} ry={5} fill="#F4C83C" />
              ))}
            </g>
          ))}
          <rect x={-26} y={-38} width={52} height={14} rx={5} fill="#C92428" />
        </g>
      );
    case "burning_scroll": {
      const flick = Math.sin(frame * 0.65) * 0.09;
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          <rect x={-42} y={-104} width={84} height={96} rx={6} fill="#e8d6b0" />
          <path d="M -28 -84 L 26 -84 M -28 -68 L 22 -68 M -28 -52 L 14 -52" strokeOpacity={0.5} strokeWidth={4} />
          <g transform={`translate(0 4) scale(${1 + flick} ${1 - flick * 0.5})`}>
            <path d="M 0 -76 Q 36 -48 30 -16 Q 26 4 0 4 Q -26 4 -30 -16 Q -36 -48 0 -76 Z" fill="#e84a1c" />
            <path d="M 0 -52 Q 18 -32 14 -8 Q 10 4 0 4 Q -10 4 -14 -8 Q -18 -32 0 -52 Z" fill="#ffae24" stroke="none" />
            <path d="M 0 -30 Q 9 -18 6 -2 Q 4 4 0 4 Q -4 4 -6 -2 Q -9 -18 0 -30 Z" fill="#fff28a" stroke="none" />
          </g>
        </g>
      );
    }
    case "mosquito": {
      const buzzY = Math.sin(frame * 0.9) * 5;
      const wingAng = Math.sin(frame * 2.4) * 28;
      return (
        <g transform={`translate(0 ${buzzY})`} stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Subtle toxic warning glow */}
          <circle cx={0} cy={-56} r={54} fill="#98d948" opacity={0.22} stroke="none" />
          {/* Fluttering translucent wings */}
          <g transform={`translate(-4 -68) rotate(${-25 + wingAng})`}>
            <ellipse cx={-28} cy={-8} rx={30} ry={11} fill="#eef7ea" opacity={0.82} />
          </g>
          <g transform={`translate(4 -68) rotate(${25 - wingAng})`}>
            <ellipse cx={28} cy={-8} rx={30} ry={11} fill="#eef7ea" opacity={0.82} />
          </g>
          {/* Legs */}
          <path d="M -14 -48 L -34 -24 L -44 -6 M 0 -46 L -12 -18 L -22 -2 M 12 -48 L 32 -22 L 42 -6" fill="none" strokeWidth={3.5} strokeLinecap="round" />
          {/* Striped malaria abdomen + thorax + head + proboscis */}
          <ellipse cx={16} cy={-48} rx={24} ry={11} transform="rotate(18 16 -48)" fill="#2d322b" />
          <path d="M 8 -54 L 4 -42 M 18 -51 L 14 -39 M 27 -48 L 23 -37" stroke="#d6e2c2" strokeWidth={3} />
          <circle cx={-8} cy={-58} r={12} fill="#3a3d36" />
          <circle cx={-22} cy={-62} r={8} fill="#252822" />
          <circle cx={-25} cy={-64} r={3} fill="#e6392e" stroke="none" />
          <line x1={-29} y1={-60} x2={-58} y2={-48} stroke={INK} strokeWidth={4} strokeLinecap="round" />
        </g>
      );
    }
    case "monas":
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          {/* Iconic Monumen Nasional Jakarta */}
          <rect x={-44} y={-20} width={88} height={20} rx={3} fill="#efeae0" />
          <path d="M -32 -20 L -24 -38 L 24 -38 L 32 -20 Z" fill="#dcd6c8" />
          <path d="M -10 -38 L -7 -118 L 7 -118 L 10 -38 Z" fill="#f7f4ec" />
          <rect x={-13} y={-126} width={26} height={8} rx={2} fill="#dcd6c8" />
          {/* Gleaming gold Monas flame */}
          <path d="M 0 -156 Q 11 -138 6 -126 L -6 -126 Q -11 -138 0 -156 Z" fill="#F4C430" />
        </g>
      );
    case "flood_arrow": {
      const dip = Math.sin(frame * 0.25) * 6;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Rising blue flood wave + red downward subsidence arrow */}
          <path d="M -58 -16 Q -30 -34 0 -16 Q 30 2 58 -16 L 58 6 L -58 6 Z" fill="#2c7ca8" />
          <g transform={`translate(0 ${dip})`}>
            <path d="M -14 -116 L 14 -116 L 14 -68 L 34 -68 L 0 -30 L -34 -68 L -14 -68 Z" fill="#d93829" />
          </g>
        </g>
      );
    }
    case "mudik_car": {
      // Classic Indonesian family mudik MPV packed with roof-rack suitcases & glowing warm headlights!
      const bounce = Math.sin(frame * 0.45) * 2.5;
      return (
        <g transform={`translate(0 ${bounce})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Roof luggage rack with tied suitcases & cardboard box (oleh-oleh!) */}
          <rect x={-36} y={-108} width={34} height={24} rx={5} fill="#c9853b" />
          <rect x={2} y={-102} width={30} height={18} rx={4} fill="#2e6f95" />
          <line x1={-40} y1={-84} x2={38} y2={-84} stroke={INK} strokeWidth={5} />
          <path d="M -26 -108 L -26 -84 M 16 -102 L 16 -84" stroke="#f2c230" strokeWidth={3} />
          {/* Car cabin & body */}
          <path d="M -68 -44 L -52 -82 L 32 -82 L 58 -48 L 76 -44 L 78 -14 L -74 -14 L -74 -38 Z" fill="#d94436" />
          {/* Cabin windows */}
          <path d="M -46 -74 L -6 -74 L -6 -48 L -56 -48 Z" fill="#cce9fa" />
          <path d="M 2 -74 L 28 -74 L 46 -48 L 2 -48 Z" fill="#cce9fa" />
          {/* Warm headlight glow */}
          <ellipse cx={72} cy={-30} rx={7} ry={9} fill="#fff3a8" />
          <ellipse cx={-70} cy={-30} rx={5} ry={8} fill="#ff4d4d" />
          {/* Wheels */}
          <circle cx={-42} cy={-12} r={17} fill="#26292e" />
          <circle cx={-42} cy={-12} r={7} fill="#d8dee4" />
          <circle cx={42} cy={-12} r={17} fill="#26292e" />
          <circle cx={42} cy={-12} r={7} fill="#d8dee4" />
        </g>
      );
    }
    case "pickaxe": {
      const swing = Math.sin(frame * 0.35) * 10;
      return (
        <g transform={`translate(0 -12) rotate(${swing})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Broken Cadas Pangeran basalt rocks at base */}
          <polygon points="-44,14 -24,-10 4,-4 18,14" fill="#5e6369" />
          <polygon points="8,14 26,-6 48,14" fill="#464b50" />
          {/* Crossed wooden handle & iron pickaxe striking stone */}
          <g transform="rotate(-24)">
            <rect x={-6} y={-96} width={12} height={106} rx={4} fill="#7a4c28" />
            <path d="M -50 -64 Q -18 -102 0 -98 Q 22 -102 52 -64 Q 24 -80 0 -80 Q -22 -80 -50 -64 Z" fill="#9ca6b0" />
            <rect x={-10} y={-98} width={20} height={20} rx={3} fill="#5c646d" />
          </g>
        </g>
      );
    }
    case "milestone": {
      // Iconic Dutch East Indies white stone PAAL / Postweg kilometer marker
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <ellipse cx={0} cy={6} rx={40} ry={10} fill="#000" opacity={0.22} stroke="none" />
          <rect x={-36} y={-8} width={72} height={14} rx={4} fill="#7d7a72" />
          <path d="M -29 -8 L -29 -88 Q 0 -108 29 -88 L 29 -8 Z" fill="#f4efe3" />
          <path d="M -29 -88 Q 0 -108 29 -88 L 29 -70 L -29 -70 Z" fill="#1e2226" />
          <text x={0} y={-44} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={15} fill="#161616" stroke="none">
            PAAL
          </text>
          <text x={0} y={-22} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={16} fill="#b82929" stroke="none">
            1000
          </text>
        </g>
      );
    }
    case "empty_chest": {
      const mothX = Math.sin(frame * 0.28) * 18;
      const mothY = -88 - Math.abs(Math.cos(frame * 0.28)) * 16;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Open empty colonial treasury chest */}
          <rect x={-52} y={-48} width={104} height={52} rx={6} fill="#7d4a22" />
          {/* Dark empty interior */}
          <polygon points="-46,-48 -36,-72 36,-72 46,-48" fill="#21140c" />
          {/* Opened chest lid tipped back */}
          <path d="M -52 -72 Q 0 -100 52 -72 L 46 -52 L -46 -52 Z" fill="#633818" />
          {/* Iron strap bands & brass lock */}
          <rect x={-38} y={-48} width={10} height={52} fill="#3c4045" />
          <rect x={28} y={-48} width={10} height={52} fill="#3c4045" />
          <rect x={-9} y={-42} width={18} height={20} rx={3} fill="#d4a017" />
          {/* Cobweb inside empty chest + tiny escaping moth */}
          <path d="M -42 -48 L -20 -66 M -36 -48 L -36 -68 M -44 -58 Q -30 -54 -22 -64" fill="none" stroke="#e8e8e8" strokeWidth={2} opacity={0.75} />
          <g transform={`translate(${mothX} ${mothY})`} strokeWidth={2}>
            <ellipse cx={-6} cy={0} rx={7} ry={4} fill="#ede4cc" />
            <ellipse cx={6} cy={0} rx={7} ry={4} fill="#ede4cc" />
            <circle cx={0} cy={0} r={3} fill="#4a3822" />
          </g>
        </g>
      );
    }
    case "keraton_split": {
      // Visual Metaphor Showstopper: One Mataram Royal Emblem cleanly sliced into 4 glowing court pieces!
      const sep = 4 + Math.sin(frame * 0.14) * 3.5;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Top-Left Quadrant: Kasultanan Yogyakarta (Crimson) */}
          <g transform={`translate(${-sep} ${-sep})`}>
            <path d="M -52 -62 L 0 -62 L 0 -10 L -52 -10 Z" fill="#a82026" />
            <path d="M -42 -42 L -14 -42 L -28 -56 Z" fill="#f2c230" strokeWidth={2.5} />
            <text x={-26} y={-20} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={18} fill="#fff4d2" stroke="none">YGY</text>
          </g>
          {/* Top-Right Quadrant: Kasunanan Surakarta (Gold-Amber) */}
          <g transform={`translate(${sep} ${-sep})`}>
            <path d="M 0 -62 L 52 -62 L 52 -10 L 0 -10 Z" fill="#d48824" />
            <path d="M 14 -42 L 42 -42 L 28 -56 Z" fill="#fff4d2" strokeWidth={2.5} />
            <text x={26} y={-20} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={18} fill="#161616" stroke="none">SKA</text>
          </g>
          {/* Bottom-Left Quadrant: Pakualaman (Royal Blue) */}
          <g transform={`translate(${-sep} ${sep})`}>
            <path d="M -52 -10 L 0 -10 L 0 42 L -52 42 Z" fill="#1d4482" />
            <text x={-26} y={24} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={18} fill="#f2c230" stroke="none">PA</text>
          </g>
          {/* Bottom-Right Quadrant: Mangkunegaran (Pare Anom Green) */}
          <g transform={`translate(${sep} ${sep})`}>
            <path d="M 0 -10 L 52 -10 L 52 42 L 0 42 Z" fill="#147340" />
            <text x={26} y={24} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={18} fill="#f2c230" stroke="none">MN</text>
          </g>
        </g>
      );
    }
    case "quill_pen": {
      // Glowing diplomatic white feather quill pen + treaty scroll & crimson wax seal
      const sway = Math.sin(frame * 0.22) * 5;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          {/* Rolled treaty parchment */}
          <rect x={-52} y={-24} width={92} height={36} rx={6} fill="#f4e6c0" />
          <path d="M -38 -12 H 24 M -38 -2 H 16" stroke="#6b5230" strokeWidth={3.5} strokeLinecap="round" />
          <circle cx={22} cy={-2} r={10} fill="#b82424" />
          {/* Golden inkpot */}
          <rect x={28} y={-32} width={28} height={34} rx={5} fill="#262b33" />
          <rect x={32} y={-40} width={20} height={10} rx={3} fill="#e0b338" />
          {/* Sweeping white diplomatic feather quill */}
          <g transform={`translate(18 -26) rotate(${24 + sway})`}>
            <path d="M 0 12 L 4 -24 Q 36 -74 22 -118 Q -16 -92 -8 -28 Z" fill="#fffdf5" />
            <path d="M 0 12 Q 8 -48 18 -106" fill="none" stroke="#d4a017" strokeWidth={3.5} />
          </g>
        </g>
      );
    }
    case "joglo_icon": {
      // Crisp Javanese Royal Joglo Keraton roof miniature icon for map pins
      return (
        <g stroke={INK} strokeWidth={3.5} strokeLinejoin="round">
          <rect x={-36} y={-22} width={72} height={24} fill="#7d4a22" />
          <line x1={-20} y1={-22} x2={-20} y2={2} stroke="#f0c040" strokeWidth={4} />
          <line x1={20} y1={-22} x2={20} y2={2} stroke="#f0c040" strokeWidth={4} />
          {/* Wide lower Joglo eaves + steep upper pyramidal brunjung roof */}
          <polygon points="-48,-20 -22,-42 22,-42 48,-20" fill="#a83424" />
          <polygon points="-24,-42 0,-74 24,-42" fill="#c94628" />
          <circle cx={0} cy={-76} r={5} fill="#f2c230" />
        </g>
      );
    }
    case "pie_fifth": {
      // Visual infographic: Village farmland pie showing 1/5 (seperlima) export slice in golden amber
      const pop = 3 + Math.sin(frame * 0.16) * 2.5;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={-38} r={46} fill="#3c7a38" />
          {/* Highlighted 72-degree (1/5) slice popping outward */}
          <g transform={`translate(${pop} ${-pop})`}>
            <path d="M 0 -38 L 0 -84 A 46 46 0 0 1 43.7 -52.2 Z" fill="#f2c230" />
          </g>
          <circle cx={0} cy={-38} r={20} fill="#18222e" />
          <text x={0} y={-31} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={22} fill="#ffe580" stroke="none">
            1/5
          </text>
        </g>
      );
    }
    case "pie_third": {
      // Visual infographic: Dutch state revenue pie showing 1/3 (sepertiga) golden treasury share
      const pop = 4 + Math.sin(frame * 0.18) * 3;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={-38} r={48} fill="#254878" />
          {/* Highlighted 120-degree (1/3) golden Batig Slot slice */}
          <g transform={`translate(${pop} ${-pop * 0.6})`}>
            <path d="M 0 -38 L 0 -86 A 48 48 0 0 1 41.6 -14 Z" fill="#f5c038" />
          </g>
          <circle cx={0} cy={-38} r={21} fill="#141c26" />
          <text x={0} y={-30} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={22} fill="#ffe580" stroke="none">
            1/3
          </text>
        </g>
      );
    }
    case "coffee_sack": {
      // Stitched burlap export sack overflowing with Java coffee beans, sugarcane & indigo
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <ellipse cx={0} cy={8} rx={42} ry={11} fill="#000" opacity={0.24} stroke="none" />
          {/* Tall sugarcane stalk peeking behind sack */}
          <rect x={22} y={-92} width={11} height={82} rx={4} fill="#6ea838" />
          <line x1={22} y1={-72} x2={33} y2={-72} stroke="#3c661c" strokeWidth={3} />
          <line x1={22} y1={-52} x2={33} y2={-52} stroke="#3c661c" strokeWidth={3} />
          {/* Plump burlap sack body */}
          <path d="M -38 4 Q -46 -42 -24 -66 L 24 -66 Q 46 -42 38 4 Z" fill="#c9a56e" />
          <path d="M -26 -66 L -34 -82 L 34 -82 L 26 -66 Z" fill="#b38d56" />
          <path d="M -28 -66 L 28 -66" stroke="#78421c" strokeWidth={6} />
          {/* Roasted coffee beans peeking out */}
          <ellipse cx={-10} cy={-78} rx={9} ry={6} fill="#4d2912" />
          <ellipse cx={6} cy={-80} rx={9} ry={6} fill="#5c3116" />
          <ellipse cx={16} cy={-76} rx={8} ry={5} fill="#3d1e0c" />
          <text x={0} y={-24} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={18} fill="#4a2b12" stroke="none">
            KOPI
          </text>
        </g>
      );
    }
    case "max_havelaar": {
      // Iconic glowing 1860 hardcover novel MAX HAVELAAR by Multatuli
      const glow = 0.25 + Math.sin(frame * 0.18) * 0.10;
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <circle cx={0} cy={-56} r={66} fill="#ffe47a" opacity={glow} stroke="none" />
          <ellipse cx={0} cy={8} rx={44} ry={10} fill="#000" opacity={0.28} stroke="none" />
          {/* Thick cream page edges */}
          <path d="M -36 -96 L 44 -96 L 44 2 L -36 2 Z" fill="#f5edd8" />
          {/* Crimson-gold antique book cover */}
          <rect x={-42} y={-104} width={78} height={102} rx={6} fill="#8c1c22" />
          <rect x={-42} y={-104} width={15} height={102} rx={4} fill="#591014" />
          <rect x={-23} y={-92} width={54} height={78} fill="none" stroke="#f0c040" strokeWidth={2.5} />
          <text x={4} y={-64} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={14} fill="#ffe48c" stroke="none">
            MAX
          </text>
          <text x={4} y={-46} textAnchor="middle" fontFamily={SERIF} fontWeight={900} fontSize={9.5} fill="#ffe48c" stroke="none">
            HAVELAAR
          </text>
          <text x={4} y={-26} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={11} fill="#fff4d2" stroke="none">
            1860
          </text>
        </g>
      );
    }
    case "empty_bowl": {
      // Heartbreaking cracked empty clay rice bowl symbolizing the 1840s Java famines
      return (
        <g stroke={INK} strokeWidth={4} strokeLinejoin="round">
          <ellipse cx={0} cy={6} rx={40} ry={10} fill="#000" opacity={0.24} stroke="none" />
          <path d="M -48 -38 Q -44 6 0 8 Q 44 6 48 -38 Z" fill="#8f6342" />
          <ellipse cx={0} cy={-38} rx={48} ry={14} fill="#523724" />
          {/* Crack line running down the empty clay bowl */}
          <path d="M 10 -24 L 4 -12 L 12 -2 L 6 6" fill="none" stroke="#161616" strokeWidth={3.5} />
        </g>
      );
    }
    default:
      return null;
  }
};

/** Authentic East Asian / Yuan-dynasty batten-sail War Junk with animated foamy wake! */
export const Ship: React.FC<{ sail?: string; flag?: string; frame: number }> = ({ sail = "#f4ead0", flag, frame }) => {
  const rock = Math.sin(frame * 0.2) * 3.8;
  const bob = Math.cos(frame * 0.2) * 2.5;
  const wake = Math.sin(frame * 0.35) * 6;
  const isEuropean =
    flag === "castile" ||
    flag === "portugal" ||
    flag === "voc" ||
    flag === "england1660" ||
    flag === "nl1667" ||
    flag === "france_napoleon" ||
    flag === "nl_batavia" ||
    flag === "nl_kingdom" ||
    flag === "britain_1801";
  const isMing = flag === "ming";
  return (
    <g transform={`translate(0 ${bob})`}>
      <path d={`M ${-82 + wake} 6 Q 0 18 ${82 - wake} 6`} fill="none" stroke="#e4f5fa" strokeOpacity={0.72} strokeWidth={6} strokeLinecap="round" />
      <g transform={`rotate(${rock})`} stroke={INK} strokeWidth={4} strokeLinejoin="round">
        {isEuropean ? (
          <>
            {/* 17th-century Dutch / English East Indiaman Galleon */}
            <path d="M -78 -42 L -44 -28 L 46 -28 L 76 -46 L 60 2 L -56 2 Z" fill="#6b3e1e" />
            <path d="M -64 -18 L 62 -18" stroke="#d8a63a" strokeWidth={5} />
            {/* Foremast & mainmast */}
            <rect x={-32} y={-118} width={6} height={90} fill="#4a2b14" />
            <rect x={8} y={-148} width={8} height={120} fill="#4a2b14" />
            {/* Billowing square sails */}
            <path d="M -54 -108 Q -20 -92 -52 -46 L -6 -46 Q 10 -86 -8 -108 Z" fill={sail} />
            <path d="M -18 -136 Q 24 -116 -14 -44 L 46 -44 Q 68 -94 42 -136 Z" fill={sail} />
            {flag && <image href={staticFile(`flags/${flag}.svg`)} x={-4} y={-110} width={48} height={36} preserveAspectRatio="none" opacity={0.95} />}
            <path d="M 16 -148 L 48 -140 L 16 -132" fill={flag === "voc" ? "#D45A1A" : "#C92828"} />
          </>
        ) : (
          <>
            {/* East Asian / Ming Treasure Junk */}
            <path d={isMing ? "M -88 -42 L -56 -28 L 56 -28 L 86 -50 L 70 4 L -68 4 Z" : "M -76 -38 L -48 -28 L 48 -28 L 72 -44 L 58 2 L -56 2 Z"} fill={isMing ? "#6e3418" : "#6e4222"} />
            <path d={isMing ? "M -76 -18 L 72 -18" : "M -66 -20 L 60 -20"} stroke={isMing ? "#E8B838" : "#9e6638"} strokeWidth={5} />
            <rect x={-4} y={isMing ? -156 : -144} width={8} height={isMing ? 128 : 116} fill="#4a2b14" />
            <path d={isMing ? "M -54 -146 Q 10 -136 56 -124 Q 44 -84 52 -42 L -50 -42 Q -34 -92 -54 -146 Z" : "M -46 -134 Q 10 -126 48 -116 Q 38 -80 44 -42 L -44 -42 Q -30 -88 -46 -134 Z"} fill={isMing ? "#B82424" : sail} />
            <path d="M -44 -112 L 48 -102 M -42 -86 L 46 -78 M -44 -62 L 46 -58" stroke={isMing ? "#E8B838" : "#5b3a1e"} strokeWidth={3} />
            {flag && <image href={staticFile(`flags/${flag}.svg`)} x={-26} y={-114} width={52} height={39} preserveAspectRatio="none" opacity={0.95} />}
            <path d={isMing ? "M 4 -156 L 44 -148 L 4 -140" : "M 4 -144 L 40 -136 L 4 -128"} fill={isMing ? "#E8B838" : "#c62828"} />
          </>
        )}
      </g>
    </g>
  );
};

// Quadratic curve helpers
export const qPoint = (a: number[], c: number[], b: number[], t: number): [number, number] => [
  (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0],
  (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1],
];
export const qTangent = (a: number[], c: number[], b: number[], t: number) => {
  const x = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]);
  const y = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]);
  return Math.atan2(y, x);
};
export const autoControl = (a: number[], b: number[], bend = 0.22): [number, number] => {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return [mx - dy * bend, my + dx * bend];
};

/** Classic war-map attack arrow: tapered body in attacker's colour, drop shadow, specular highlight. */
export const AttackArrow: React.FC<{ a: number[]; c: number[]; b: number[]; p: number; color: string; width?: number }> = ({ a, c, b, p, color, width = 34 }) => {
  if (p <= 0.001) return null;
  const N = 40;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  const tEnd = Math.max(0.02, p) * 0.94;
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * tEnd;
    const [x, y] = qPoint(a, c, b, t);
    const ang = qTangent(a, c, b, t);
    const w = width * (0.35 + 0.65 * (i / N)) * 0.5;
    left.push([x + Math.cos(ang - Math.PI / 2) * w, y + Math.sin(ang - Math.PI / 2) * w]);
    right.push([x + Math.cos(ang + Math.PI / 2) * w, y + Math.sin(ang + Math.PI / 2) * w]);
  }
  const [ex, ey] = qPoint(a, c, b, tEnd);
  const ang = qTangent(a, c, b, tEnd);
  const hw = width * 1.05;
  const h1: [number, number] = [ex + Math.cos(ang - Math.PI / 2) * hw, ey + Math.sin(ang - Math.PI / 2) * hw];
  const h2: [number, number] = [ex + Math.cos(ang + Math.PI / 2) * hw, ey + Math.sin(ang + Math.PI / 2) * hw];
  const tipFar: [number, number] = [ex + Math.cos(ang) * width * 1.5, ey + Math.sin(ang) * width * 1.5];
  const pts = [...left, h1, tipFar, h2, ...right.reverse()];
  const d = "M " + pts.map((q) => q.join(" ")).join(" L ") + " Z";
  return (
    <g>
      <path d={d} fill="#000" opacity={0.28} transform="translate(5 7)" />
      <path d={d} fill={color} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d={"M " + left.slice(2, -2).map((q) => q.join(" ")).join(" L ")} fill="none" stroke="#fff" strokeOpacity={0.38} strokeWidth={4.5} />
    </g>
  );
};

export const Bubble: React.FC<{ text: string; style?: "cloud" | "speech" | "badge"; s: number }> = ({ text, style = "speech", s }) => {
  const fs = 36;
  const w = Math.max(168, text.length * fs * 0.69 + 72);
  const h = fs + 36;
  const fill = style === "badge" ? "#1d3880" : "#fffdf5";
  const color = style === "badge" ? "#fff8dc" : INK;
  return (
    <g transform={`scale(${s})`}>
      {/* Soft shadow */}
      <rect x={-w / 2 + 5} y={-h + 7} width={w} height={h} rx={style === "cloud" ? h / 2 : 22} fill="#000" opacity={0.28} />
      {style === "cloud" ? (
        <g fill={fill} stroke={INK} strokeWidth={5}>
          <circle cx={-14} cy={32} r={10} />
          <circle cx={-26} cy={56} r={6} />
        </g>
      ) : style === "speech" ? (
        <path d="M -18 4 L 0 40 L 18 4 Z" fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      ) : null}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={style === "cloud" ? h / 2 : 22} fill={fill} stroke={style === "badge" ? "#F2C230" : INK} strokeWidth={5} />
      {style === "speech" && <path d="M -15 2 L 15 2" stroke={fill} strokeWidth={8} />}
      <text y={-h / 2 + fs * 0.36} textAnchor="middle" fontFamily={SERIF} fontWeight={800} fontSize={fs} fill={color}>
        {text}
      </text>
    </g>
  );
};
