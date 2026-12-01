import React from 'react';
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  continueRender,
  delayRender,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

// Huisstijl (docs/site.css + kennis/merk.md)
export const C = {
  plum: '#38212e',
  plumDeep: '#2a1822',
  ink: '#36232d',
  muted: '#775565',
  cream: '#fbf8f3',
  creamWarm: '#f4e8dc',
  amber: '#b97525',
  amberLight: '#e9c997',
  line: '#d9cfc9',
};
export const SERIF = "'Gelasio', Georgia, 'Times New Roman', serif";
export const SANS = "'Arimo', Arial, Helvetica, sans-serif";

// Lettertypes laden voordat er gerenderd wordt
const fontHandle = typeof window !== 'undefined' ? delayRender('fonts') : 0;
if (typeof window !== 'undefined') {
  const faces = [
    new FontFace('Gelasio', `url(${staticFile('gelasio-latin-400-normal.woff2')})`, {weight: '400', style: 'normal'}),
    new FontFace('Gelasio', `url(${staticFile('gelasio-latin-400-italic.woff2')})`, {weight: '400', style: 'italic'}),
    new FontFace('Arimo', `url(${staticFile('arimo-latin-400-normal.woff2')})`, {weight: '400'}),
    new FontFace('Arimo', `url(${staticFile('arimo-latin-700-normal.woff2')})`, {weight: '700'}),
  ];
  Promise.all(faces.map((f) => f.load()))
    .then((loaded) => {
      loaded.forEach((f) => document.fonts.add(f));
      continueRender(fontHandle);
    })
    .catch((e) => {
      console.error(e);
      continueRender(fontHandle);
    });
}

export const FADE = 15; // frames voor cross-fade

const ease = Easing.bezier(0.22, 1, 0.36, 1);

/** Scène die zacht over de vorige heen faded (alleen fade-in, zodat de vorige scène eronder blijft staan). */
export const Scene: React.FC<{
  from: number;
  dur: number;
  fadeIn?: boolean;
  bg?: string;
  children: React.ReactNode;
}> = ({from, dur, fadeIn = true, bg = C.plum, children}) => (
  <Sequence from={from} durationInFrames={dur}>
    <SceneInner fadeIn={fadeIn} bg={bg}>
      {children}
    </SceneInner>
  </Sequence>
);

const SceneInner: React.FC<{fadeIn: boolean; bg: string; children: React.ReactNode}> = ({fadeIn, bg, children}) => {
  const f = useCurrentFrame();
  const o = fadeIn ? interpolate(f, [0, FADE], [0, 1], {extrapolateRight: 'clamp', easing: Easing.inOut(Easing.ease)}) : 1;
  return <AbsoluteFill style={{background: bg, opacity: o}}>{children}</AbsoluteFill>;
};

/** Tekst die rustig in beeld komt (fade + kleine slide omhoog). */
export const Reveal: React.FC<{
  delay?: number;
  dur?: number;
  dy?: number;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({delay = 0, dur = 22, dy = 28, style, children}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [delay, delay + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return <div style={{opacity: p, transform: `translateY(${(1 - p) * dy}px)`, ...style}}>{children}</div>;
};

/** Ken Burns: langzaam zoomen en pannen over een foto. */
export const KenBurns: React.FC<{
  src: string;
  dur: number;
  from?: number;
  to?: number;
  pos?: string; // object-position
  x?: [number, number];
  y?: [number, number];
  origin?: string;
  style?: React.CSSProperties;
}> = ({src, dur, from = 1.04, to = 1.14, pos = '50% 50%', x = [0, 0], y = [0, 0], origin = '50% 50%', style}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [0, dur], [0, 1], {extrapolateRight: 'clamp'});
  const s = from + (to - from) * p;
  const tx = x[0] + (x[1] - x[0]) * p;
  const ty = y[0] + (y[1] - y[0]) * p;
  return (
    <div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...style}}>
      <Img
        src={staticFile(src)}
        style={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: pos,
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
          transformOrigin: origin,
        }}
      />
    </div>
  );
};

/** Foto in een kader (boog bovenaan, zoals een raam) met Ken Burns. */
export const FramedPhoto: React.FC<{
  src: string;
  dur: number;
  left: number;
  top: number;
  width: number;
  height: number;
  arch?: boolean;
  pos?: string;
  from?: number;
  to?: number;
  x?: [number, number];
  y?: [number, number];
  origin?: string;
}> = ({left, top, width, height, arch = true, ...kb}) => (
  <div
    style={{
      position: 'absolute',
      left,
      top,
      width,
      height,
      overflow: 'hidden',
      borderRadius: arch ? `${width / 2}px ${width / 2}px 14px 14px` : 14,
      boxShadow: '0 30px 80px rgba(20,8,14,0.45)',
    }}
  >
    <KenBurns {...kb} />
  </div>
);

export const Eyebrow: React.FC<{color?: string; children: React.ReactNode; style?: React.CSSProperties}> = ({
  color = C.amberLight,
  children,
  style,
}) => (
  <div
    style={{
      fontFamily: SANS,
      fontWeight: 700,
      fontSize: 30,
      letterSpacing: '0.19em',
      textTransform: 'uppercase',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Headline: React.FC<{color?: string; size?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({
  color = C.cream,
  size = 104,
  children,
  style,
}) => (
  <div
    style={{
      fontFamily: SERIF,
      fontSize: size,
      lineHeight: 1.04,
      letterSpacing: '-0.04em',
      color,
      ...style,
    }}
  >
    {children}
  </div>
);

/** Ondertitel voor de (optionele) voice-over: NL boven, DE eronder. Blijft boven de onderste 350 px. */
export const Subtitle: React.FC<{nl: string; de: string; delay?: number; dark?: boolean; top?: number}> = ({
  nl,
  de,
  delay = 8,
  dark = true,
  top = 1340,
}) => (
  <div style={{position: 'absolute', left: 90, right: 90, top, display: 'flex', justifyContent: 'center'}}>
    <Reveal delay={delay} dy={14}>
      <div
        style={{
          background: dark ? 'rgba(42,24,34,0.78)' : 'rgba(251,248,243,0.9)',
          color: dark ? C.cream : C.ink,
          borderRadius: 10,
          padding: '20px 30px',
          textAlign: 'center',
          fontFamily: SANS,
          fontSize: 34,
          lineHeight: 1.35,
        }}
      >
        <div>{nl}</div>
        <div style={{opacity: 0.72, fontSize: 30, marginTop: 6}}>{de}</div>
      </div>
    </Reveal>
  </div>
);

export const Logo: React.FC<{size?: number; color?: string}> = ({size = 120, color = C.cream}) => (
  <div style={{fontFamily: SERIF, fontSize: size, letterSpacing: '-0.08em', lineHeight: 1.02, color}}>
    dusk <span style={{fontStyle: 'italic', fontSize: '0.84em'}}>&amp; co.</span>
  </div>
);

export const Moon: React.FC<{size?: number; style?: React.CSSProperties}> = ({size = 150, style}) => (
  <Img src={staticFile('moon.svg')} style={{width: size, height: size, ...style}} />
);

/** Eind-kaart: maan, logo, Instagram-naam. */
export const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const glow = interpolate(f, [0, 45], [0.85, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: C.plum, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 40, marginTop: -60}}>
        <Reveal delay={4} dy={18}>
          <Moon size={170} style={{transform: `scale(${glow})`}} />
        </Reveal>
        <Reveal delay={10}>
          <Logo size={150} />
        </Reveal>
        <Reveal delay={18}>
          <div style={{fontFamily: SANS, fontSize: 40, letterSpacing: '0.08em', color: C.amberLight}}>@duskandcoeu</div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};

/** Zachte vignet/verloop zodat tekst leesbaar blijft op foto's. */
export const Shade: React.FC<{top?: number; bottom?: number}> = ({top = 0.65, bottom = 0.25}) => (
  <AbsoluteFill
    style={{
      background: `linear-gradient(180deg, rgba(42,24,34,${top}) 0%, rgba(42,24,34,${top * 0.5}) 32%, rgba(42,24,34,0) 55%, rgba(42,24,34,${bottom}) 100%)`,
    }}
  />
);

export const useDur = () => useVideoConfig().durationInFrames;
