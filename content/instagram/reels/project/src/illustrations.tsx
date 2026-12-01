import React from 'react';
import {Easing, interpolate, useCurrentFrame} from 'remotion';
import {C} from './lib';

const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** Getekend amberkleurig flesje (illustratie, geen foto). fill = vulniveau 0..1 (null = gewoon gevuld glas). */
export const BottleIcon: React.FC<{width?: number; fill?: number | null; id?: string; label?: boolean}> = ({
  width = 120,
  fill = null,
  id = 'b',
  label = true,
}) => {
  const h = width * 2.5;
  const level = fill === null ? 1 : fill;
  const liquidTop = 298 - 228 * level;
  return (
    <svg width={width} height={h} viewBox="0 0 120 300">
      <defs>
        <linearGradient id={`glass-${id}`} x1="0" x2="1">
          <stop offset="0" stopColor="#5a2c0c" />
          <stop offset="0.45" stopColor="#b56a26" />
          <stop offset="1" stopColor="#5a2c0c" />
        </linearGradient>
        <clipPath id={`body-${id}`}>
          <path d="M20 100 Q20 70 60 70 Q100 70 100 100 L100 285 Q100 298 87 298 L33 298 Q20 298 20 285 Z" />
        </clipPath>
      </defs>
      <rect x="45" y="0" width="30" height="22" rx="3" fill="#1d1416" />
      <rect x="74" y="6" width="12" height="7" rx="2" fill="#1d1416" />
      <rect x="38" y="22" width="44" height="34" rx="5" fill="#1d1416" />
      <rect x="46" y="56" width="28" height="16" fill="#6b3812" />
      <path
        d="M20 100 Q20 70 60 70 Q100 70 100 100 L100 285 Q100 298 87 298 L33 298 Q20 298 20 285 Z"
        fill={fill === null ? `url(#glass-${id})` : 'rgba(181,106,38,0.25)'}
        stroke="#7a4216"
        strokeWidth="2"
      />
      {fill !== null && (
        <g clipPath={`url(#body-${id})`}>
          <rect x="0" y={liquidTop} width="120" height="300" fill={`url(#glass-${id})`} />
        </g>
      )}
      {label && <rect x="26" y="150" width="68" height="92" rx="2" fill={C.cream} opacity="0.95" />}
      <rect x="29" y="104" width="6" height="170" rx="3" fill="#fff" opacity="0.16" />
    </svg>
  );
};

export const DropIcon: React.FC<{size?: number; color?: string}> = ({size = 120, color = C.amberLight}) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120">
    <path d="M50 4 C50 4 90 56 90 80 A40 40 0 0 1 10 80 C10 56 50 4 50 4 Z" fill="none" stroke={color} strokeWidth="5" />
    <path d="M30 82 A20 20 0 0 0 46 101" fill="none" stroke={color} strokeWidth="5" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const CrystalIcon: React.FC<{size?: number; color?: string}> = ({size = 120, color = C.amberLight}) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120">
    <polygon points="50,6 88,30 88,86 50,112 12,86 12,30" fill="none" stroke={color} strokeWidth="5" strokeLinejoin="round" />
    <polyline points="12,30 50,52 88,30" fill="none" stroke={color} strokeWidth="4" strokeLinejoin="round" opacity="0.7" />
    <line x1="50" y1="52" x2="50" y2="112" stroke={color} strokeWidth="4" opacity="0.7" />
  </svg>
);

/** Doos die dichtgaat: flesje zakt erin, kleppen vouwen dicht, tape, maan-sticker. */
export const BoxScene: React.FC<{width?: number}> = ({width = 640}) => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [6, 34], [-120, 280], {...clamp, easing: ease});
  const bottleOpacity = interpolate(f, [6, 14], [0, 1], clamp);
  const flapL = interpolate(f, [36, 56], [1, -0.02], {...clamp, easing: Easing.inOut(Easing.ease)});
  const flapR = interpolate(f, [44, 64], [1, -0.02], {...clamp, easing: Easing.inOut(Easing.ease)});
  const closed = f >= 64 ? 1 : 0;
  const tape = interpolate(f, [66, 80], [0, 1], {...clamp, easing: ease});
  const sticker = interpolate(f, [78, 90], [0, 1], {...clamp, easing: ease});
  const kraft = '#c8a27a';
  const kraftDark = '#a9845c';
  return (
    <svg width={width} height={width * 0.9} viewBox="0 0 600 540" style={{overflow: 'visible'}}>
      {/* achterwand */}
      <rect x="110" y="250" width="380" height="250" fill={kraftDark} />
      {/* flesje */}
      {!(f >= 64) && <g transform={`translate(255 ${drop})`} opacity={bottleOpacity}>
        <BottleIcon width={90} id="box" />
      </g>}
      {/* voorkant */}
      <rect x="100" y="270" width="400" height="250" rx="6" fill={kraft} />
      <rect x="100" y="270" width="400" height="16" fill={kraftDark} opacity="0.5" />
      {/* kleppen */}
      {!closed && (
        <>
          <g transform={`translate(0 270) scale(1 ${flapL}) translate(0 -270)`}>
            <polygon points="100,270 300,270 290,140 115,150" fill={kraft} stroke={kraftDark} strokeWidth="2" />
          </g>
          <g transform={`translate(0 270) scale(1 ${flapR}) translate(0 -270)`}>
            <polygon points="300,270 500,270 485,150 310,140" fill="#d4b089" stroke={kraftDark} strokeWidth="2" />
          </g>
        </>
      )}
      {closed === 1 && (
        <>
          <rect x="96" y="256" width="408" height="22" rx="4" fill="#d4b089" />
          <rect x={300 - 30} y="252" width="60" height={30 + 150 * tape} fill={C.cream} opacity="0.85" />
          <g transform={`translate(300 400) scale(${sticker})`}>
            <circle r="52" fill={C.plum} />
            <path d="M18 14A26 26 0 0 1 -9 -22a26 26 0 1 0 27 36Z" fill={C.amberLight} />
          </g>
        </>
      )}
    </svg>
  );
};

/** Teil met warm water en opstijgende damp. */
export const BasinScene: React.FC<{width?: number}> = ({width = 760}) => {
  const f = useCurrentFrame();
  const fillP = interpolate(f, [0, 50], [0.25, 1], {...clamp, easing: ease});
  const steam = (i: number) => {
    const t = ((f + i * 22) % 66) / 66;
    return {o: Math.sin(t * Math.PI) * 0.8, y: -t * 120};
  };
  return (
    <svg width={width} height={width * 0.85} viewBox="0 0 600 510">
      {[0, 1, 2].map((i) => {
        const s = steam(i);
        const x = 220 + i * 80;
        return (
          <path
            key={i}
            d={`M${x} 200 C${x - 25} 170 ${x + 25} 140 ${x} 110 C${x - 25} 80 ${x + 25} 50 ${x} 20`}
            fill="none"
            stroke={C.cream}
            strokeWidth="7"
            strokeLinecap="round"
            opacity={s.o * fillP}
            transform={`translate(0 ${s.y})`}
          />
        );
      })}
      <path d="M50 260 L550 260 Q530 480 300 490 Q70 480 50 260 Z" fill="#e7d8c6" />
      <path d="M70 300 Q300 330 530 300 Q512 470 300 478 Q88 470 70 300 Z" fill="#d6c3ad" opacity="0.5" />
      <ellipse cx="300" cy="260" rx="250" ry="44" fill="#f4ebe0" />
      <ellipse cx="300" cy="264" rx={226 * fillP} ry={34 * fillP} fill="#c9a98c" />
      <ellipse cx="300" cy="260" rx={200 * fillP} ry={24 * fillP} fill="#dcc0a2" opacity="0.7" />
    </svg>
  );
};

/** Keukenweegschaal met schaaltje waar vlokken in vallen. */
export const ScaleScene: React.FC<{width?: number}> = ({width = 640}) => {
  const f = useCurrentFrame();
  const flakes = Array.from({length: 14}, (_, i) => i);
  const needle = interpolate(f, [10, 60], [-60, 25], {...clamp, easing: ease});
  return (
    <svg width={width} height={width * 0.85} viewBox="0 0 600 510">
      {flakes.map((i) => {
        const start = 4 + i * 3.5;
        const y = interpolate(f, [start, start + 22], [-40, 175 + (i % 3) * 8], {...clamp, easing: Easing.in(Easing.quad)});
        const o = interpolate(f, [start, start + 4], [0, 1], clamp);
        const x = 240 + ((i * 37) % 120);
        return (
          <rect key={i} x={x} y={y} width="18" height="13" rx="2" fill="#ffffff" stroke="#b9a48c" strokeWidth="2" opacity={o} transform={`rotate(${(i * 47) % 90} ${x + 8} ${y + 5})`} />
        );
      })}
      {/* schaaltje */}
      <path d="M200 190 L400 190 Q392 250 300 256 Q208 250 200 190 Z" fill="#efe4d6" />
      <ellipse cx="300" cy="190" rx="100" ry="16" fill="#f8f1e8" />
      {/* plateau en voet */}
      <rect x="160" y="262" width="280" height="18" rx="9" fill="#cdbba8" />
      <rect x="120" y="290" width="360" height="170" rx="40" fill="#e7d8c6" />
      <circle cx="300" cy="375" r="58" fill={C.plum} />
      <circle cx="300" cy="375" r="50" fill="none" stroke={C.amberLight} strokeWidth="3" opacity="0.6" />
      <line x1="300" y1="375" x2="300" y2="332" stroke={C.amberLight} strokeWidth="6" strokeLinecap="round" transform={`rotate(${needle} 300 375)`} />
      <circle cx="300" cy="375" r="7" fill={C.amberLight} />
    </svg>
  );
};

/** Bovenaanzicht van water: kringen, vlokken die verdwijnen, roerbeweging. */
export const RippleScene: React.FC<{size?: number}> = ({size = 820}) => {
  const f = useCurrentFrame();
  const rings = [0, 1, 2, 3];
  const flakes = Array.from({length: 16}, (_, i) => i);
  const swirl = f * 4;
  return (
    <svg width={size} height={size} viewBox="0 0 600 600">
      <circle cx="300" cy="300" r="290" fill="#e7d8c6" />
      <circle cx="300" cy="300" r="255" fill="#c9a98c" />
      {rings.map((i) => {
        const t = ((f + i * 18) % 72) / 72;
        return <circle key={i} cx="300" cy="300" r={30 + t * 220} fill="none" stroke={C.cream} strokeWidth={4 - t * 3} opacity={(1 - t) * 0.7} />;
      })}
      {flakes.map((i) => {
        const a = (i / flakes.length) * Math.PI * 2 + f * 0.03;
        const r = 70 + ((i * 53) % 140);
        const x = 300 + Math.cos(a) * r;
        const y = 300 + Math.sin(a) * r;
        const fade = interpolate(f, [10 + i * 2, 60 + i * 2], [1, 0], clamp);
        return <rect key={i} x={x - 7} y={y - 5} width="14" height="10" rx="2" fill={C.cream} opacity={fade} transform={`rotate(${(i * 41 + f * 2) % 180} ${x} ${y})`} />;
      })}
      <g transform={`rotate(${swirl} 300 300)`}>
        <path d="M300 160 A140 140 0 0 1 440 300" fill="none" stroke={C.cream} strokeWidth="6" strokeLinecap="round" opacity="0.55" />
        <path d="M300 440 A140 140 0 0 1 160 300" fill="none" stroke={C.cream} strokeWidth="6" strokeLinecap="round" opacity="0.55" />
      </g>
    </svg>
  );
};

/** Ring die langzaam volloopt, maan in het midden. */
export const TimeRing: React.FC<{size?: number; dur: number}> = ({size = 560, dur}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [8, dur], [0, 0.82], {...clamp, easing: Easing.inOut(Easing.ease)});
  const r = 250;
  const circ = 2 * Math.PI * r;
  return (
    <svg width={size} height={size} viewBox="0 0 600 600">
      <circle cx="300" cy="300" r={r} fill="none" stroke={C.line} strokeWidth="10" />
      <circle
        cx="300"
        cy="300"
        r={r}
        fill="none"
        stroke={C.amber}
        strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={`${circ * p} ${circ}`}
        transform="rotate(-90 300 300)"
      />
      <g transform="translate(300 300) scale(2.6) translate(-32 -32)">
        <rect width="64" height="64" rx="14" fill={C.plum} />
        <path fill={C.amberLight} d="M47 41A21 21 0 0 1 25 12a21 21 0 1 0 22 29Z" />
        <path fill="#fff1dc" d="m45 13 1.8 5.2L52 20l-5.2 1.8L45 27l-1.8-5.2L38 20l5.2-1.8Z" />
      </g>
    </svg>
  );
};
