import React from 'react';
import {AbsoluteFill, OffthreadVideo, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {
  C,
  EndCard,
  Eyebrow,
  FramedPhoto,
  Headline,
  KenBurns,
  Logo,
  Reveal,
  SANS,
  SERIF,
  Scene,
  Shade,
  Subtitle,
} from './lib';
import {BasinScene, BottleIcon, BoxScene, CrystalIcon, DropIcon, RippleScene, ScaleScene, TimeRing} from './illustrations';

const center: React.CSSProperties = {position: 'absolute', left: 90, right: 90, textAlign: 'center'};
const Em: React.FC<{children: React.ReactNode; color?: string}> = ({children, color = C.amberLight}) => (
  <span style={{fontStyle: 'italic', color}}>{children}</span>
);

/* ---------------- Gedeelde scènes ---------------- */

const SprayPackshot: React.FC<{dur: number}> = ({dur}) => (
  <>
    <div style={{...center, top: 250}}>
      <Reveal delay={6}>
        <Logo size={104} />
      </Reveal>
    </div>
    <FramedPhoto src="spray.webp" dur={dur} left={170} top={430} width={740} height={860} from={1.0} to={1.08} />
    <div style={{...center, top: 1325}}>
      <Reveal delay={14}>
        <Headline size={86}>Magnesium Spray</Headline>
      </Reveal>
      <Reveal delay={24} style={{marginTop: 26}}>
        <Eyebrow>Shop the evening ritual</Eyebrow>
      </Reveal>
    </div>
  </>
);

/* ---------------- Reel 1: de spray (8 dec) ---------------- */

export const Reel1: React.FC<{withIngredients: boolean}> = ({withIngredients}) => {
  const s1 = withIngredients ? 120 : 150;
  const s2From = s1 - 15;
  const s2 = 150;
  const s3From = withIngredients ? s2From + s2 - 15 : s1 - 15;
  const s3 = withIngredients ? 120 : 135;
  const endFrom = s3From + s3 - 15;
  return (
    <AbsoluteFill style={{background: C.plum}}>
      <Scene from={0} dur={s1} fadeIn={false}>
        <div style={{...center, top: 270}}>
          <Headline size={100}>Your evening ritual,</Headline>
          <Headline size={100}>
            <Em>in amber glass.</Em>
          </Headline>
        </div>
        {/* hero-crop.png = hero.webp bijgesneden (x 930-1440, y 30-660): alleen fles, schaaltje, kaars; geen stof/plaid */}
        <FramedPhoto src="hero-crop.png" dur={s1} left={184} top={520} width={712} height={880} pos="50% 50%" from={1.0} to={1.08} origin="50% 40%" />
        <Subtitle nl="Eén laatste ding voor je avondritueel." de="Noch eine Sache für dein Abendritual." delay={12} top={1420} />
      </Scene>

      {withIngredients && (
        <Scene from={s2From} dur={s2} bg={C.cream}>
          <div style={{...center, top: 280}}>
            <Reveal delay={8}>
              <Eyebrow color={C.muted}>The two ingredients:</Eyebrow>
            </Reveal>
            <Reveal delay={18} style={{marginTop: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28}}>
              <DropIcon size={70} color={C.amber} />
              <Headline color={C.ink} size={84}>
                Dutch spring water.
              </Headline>
            </Reveal>
            <Reveal delay={36} style={{marginTop: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28}}>
              <CrystalIcon size={70} color={C.amber} />
              <Headline color={C.muted} size={84} style={{fontStyle: 'italic', textAlign: 'left'}}>
                Zechstein
                <br />
                magnesium chloride.
              </Headline>
            </Reveal>
          </div>
          <FramedPhoto src="spray.webp" dur={s2} left={310} top={790} width={460} height={460} arch={false} from={1.1} to={1.2} />
          <Subtitle
            nl="Twee ingrediënten: Nederlands bronwater en Zechstein-magnesiumchloride."
            de="Zwei Zutaten: niederländisches Quellwasser und Zechstein-Magnesiumchlorid."
            delay={20}
            top={1310}
          />
        </Scene>
      )}

      <Scene from={s3From} dur={s3}>
        <SprayPackshot dur={s3} />
      </Scene>
      <Scene from={endFrom} dur={60}>
        <EndCard />
      </Scene>
    </AbsoluteFill>
  );
};

/* ---------------- Reel 2: het bad (11 dec) ---------------- */

const PourClip: React.FC = () => {
  const f = useCurrentFrame();
  const s = interpolate(f, [0, 150], [1.0, 1.05]);
  return (
    <div style={{position: 'absolute', left: 0, top: 600, width: 1080, height: 1320, overflow: 'hidden'}}>
      <OffthreadVideo muted src={staticFile('bath-pour.mp4')} style={{width: 1080, height: 1320, transform: `scale(${s})`, transformOrigin: '70% 20%'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 220, background: `linear-gradient(180deg, ${C.plum}, rgba(56,33,46,0))`}} />
    </div>
  );
};

export const Reel2: React.FC = () => (
  <AbsoluteFill style={{background: C.plum}}>
    <Scene from={0} dur={105} fadeIn={false}>
      <KenBurns src="ritual.webp" dur={105} pos="71% 50%" from={1.04} to={1.12} origin="70% 25%" />
      <Shade top={0.15} bottom={0.75} />
      <div style={{position: 'absolute', left: 90, right: 90, top: 1130}}>
        <Headline size={120}>My kind</Headline>
        <Headline size={120}>
          <Em>of nightlife.</Em>
        </Headline>
      </div>
    </Scene>

    <Scene from={90} dur={150}>
      <PourClip />
      <div style={{position: 'absolute', left: 90, right: 90, top: 270}}>
        <Reveal delay={8}>
          <Headline size={112}>Warm water.</Headline>
        </Reveal>
        <Reveal delay={22}>
          <Headline size={112}>
            <Em>Mineral flakes.</Em>
          </Headline>
        </Reveal>
      </div>
      <Subtitle nl="Warm water. Een handvol vlokken." de="Warmes Wasser. Eine Handvoll Flocken." delay={20} top={1360} />
    </Scene>

    <Scene from={225} dur={120}>
      <FramedPhoto src="flakes.webp" dur={120} left={160} top={280} width={760} height={880} from={1.0} to={1.08} />
      <div style={{...center, top: 1215}}>
        <Reveal delay={10}>
          <Headline size={84}>
            Magnesium <Em>Bath Flakes</Em>
          </Headline>
        </Reveal>
        <Reveal delay={22} style={{marginTop: 30}}>
          <Eyebrow>Shop the bath ritual</Eyebrow>
        </Reveal>
      </div>
    </Scene>

    <Scene from={330} dur={60}>
      <EndCard />
    </Scene>
  </AbsoluteFill>
);

/* ---------------- Reel 3: met de hand afgevuld (15 dec) ---------------- */

const BottleRow: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center', gap: 34}}>
    {[0, 1, 2, 3, 4].map((i) => (
      <Reveal key={i} delay={4 + i * 6} dy={40}>
        <BottleIcon width={150} id={`row${i}`} label={false} />
      </Reveal>
    ))}
  </div>
);

const Filling: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [30, 95], [0, 0.85], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const merge = interpolate(f, [10, 40], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 700, height: 600}}>
      <div style={{position: 'absolute', left: 150 + merge * 120, top: 60, opacity: 1 - merge * 0.85}}>
        <DropIcon size={130} />
      </div>
      <div style={{position: 'absolute', right: 150 + merge * 120, top: 60, opacity: 1 - merge * 0.85}}>
        <CrystalIcon size={130} />
      </div>
      <div style={{position: 'absolute', left: 540 - 100, top: 70}}>
        <BottleIcon width={200} fill={fill} id="fill" />
      </div>
    </div>
  );
};

export const Reel3: React.FC = () => (
  <AbsoluteFill style={{background: C.plum}}>
    <Scene from={0} dur={90} fadeIn={false}>
      <div style={{...center, top: 330}}>
        <Headline size={124}>Small batch,</Headline>
        <Headline size={124}>
          <Em>by hand.</Em>
        </Headline>
      </div>
      <BottleRow />
    </Scene>

    <Scene from={75} dur={105}>
      <div style={{...center, top: 290}}>
        <Reveal delay={8}>
          <Headline size={84}>Nederlands bronwater</Headline>
        </Reveal>
        <Reveal delay={16}>
          <Headline size={62} style={{whiteSpace: 'nowrap', marginTop: 10}}>
            <Em>+ Zechstein-magnesiumchloride</Em>
          </Headline>
        </Reveal>
      </div>
      <Filling />
      <Subtitle
        nl="Nederlands bronwater en magnesiumchloride van de Zechstein-bron."
        de="Niederländisches Quellwasser und Magnesiumchlorid aus der Zechstein-Lagerstätte."
        delay={22}
        top={1330}
      />
    </Scene>

    <Scene from={165} dur={90}>
      <div style={{...center, top: 260}}>
        <Reveal delay={8}>
          <Headline size={96}>Met de hand afgevuld</Headline>
        </Reveal>
        <Reveal delay={18}>
          <Headline size={72} style={{marginTop: 10}}>
            <Em>Von Hand abgefüllt</Em>
          </Headline>
        </Reveal>
      </div>
      <FramedPhoto src="hero-crop.png" dur={90} left={230} top={530} width={620} height={767} pos="50% 50%" from={1.0} to={1.08} origin="50% 40%" />
      <Subtitle nl="Elke fles met de hand." de="Jede Flasche von Hand." delay={16} top={1340} />
    </Scene>

    <Scene from={240} dur={75}>
      <KenBurns src="spray.webp" dur={75} pos="50% 50%" from={1.05} to={1.22} origin="50% 52%" />
    </Scene>

    <Scene from={300} dur={105}>
      <div style={{...center, top: 300}}>
        <Reveal delay={8}>
          <Headline size={92}>Zelf ingepakt in Nederland</Headline>
        </Reveal>
        <Reveal delay={18}>
          <Headline size={64} style={{marginTop: 18}}>
            <Em>Selbst verpackt in den Niederlanden</Em>
          </Headline>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 160, top: 700}}>
        <BoxScene width={760} />
      </div>
      <Subtitle nl="En zelf ingepakt." de="Und selbst verpackt." delay={20} top={1380} />
    </Scene>

    <Scene from={390} dur={60}>
      <EndCard />
    </Scene>
  </AbsoluteFill>
);

/* ---------------- Reel 4: voetenbad (18 dec) ---------------- */

const TwoLang: React.FC<{nl: React.ReactNode; de: React.ReactNode; color?: string; deColor?: string; size?: number; top?: number}> = ({
  nl,
  de,
  color = C.cream,
  deColor = C.amberLight,
  size = 104,
  top = 290,
}) => (
  <div style={{...center, top}}>
    <Reveal delay={6}>
      <Headline size={size} color={color}>
        {nl}
      </Headline>
    </Reveal>
    <Reveal delay={16}>
      <Headline size={size * 0.72} color={deColor} style={{fontStyle: 'italic', marginTop: 12}}>
        {de}
      </Headline>
    </Reveal>
  </div>
);

export const Reel4: React.FC = () => (
  <AbsoluteFill style={{background: C.plum}}>
    <Scene from={0} dur={75} fadeIn={false}>
      <div style={{...center, top: 300}}>
        <Headline size={124}>Geen bad?</Headline>
        <Headline size={90} color={C.amberLight} style={{fontStyle: 'italic', marginTop: 14}}>
          Keine Badewanne?
        </Headline>
      </div>
      <div style={{position: 'absolute', left: 160, top: 770}}>
        <BasinScene width={760} />
      </div>
    </Scene>

    <Scene from={60} dur={90} bg={C.cream}>
      <div style={{...center, top: 270}}>
        <Reveal delay={6}>
          <div style={{fontFamily: SERIF, fontSize: 210, letterSpacing: '-0.05em', color: C.ink, lineHeight: 1}}>50–100 g</div>
        </Reveal>
      </div>
      <div style={{position: 'absolute', left: 150, top: 560}}>
        <ScaleScene width={780} />
      </div>
      <Subtitle nl="Vijftig tot honderd gram." de="Fünfzig bis hundert Gramm." delay={14} top={1340} />
    </Scene>

    <Scene from={135} dur={90}>
      <TwoLang nl="Roeren tot opgelost" de="Umrühren" />
      <div style={{position: 'absolute', left: 170, top: 640}}>
        <RippleScene size={740} />
      </div>
    </Scene>

    <Scene from={210} dur={120} bg={C.cream}>
      <TwoLang nl="20–30 minuten voor jezelf" de="20–30 Minuten für dich" color={C.ink} deColor={C.muted} size={76} top={290} />
      <div style={{position: 'absolute', left: 290, top: 640}}>
        <TimeRing size={500} dur={120} />
      </div>
      <Subtitle
        nl="Twintig tot dertig minuten. Een boek, een plaid, een moment voor jezelf."
        de="Zwanzig bis dreißig Minuten. Ein Buch, eine Decke, Zeit für dich."
        delay={18}
        top={1210}
      />
    </Scene>

    <Scene from={315} dur={90}>
      <FramedPhoto src="flakes.webp" dur={90} left={160} top={280} width={760} height={880} from={1.0} to={1.08} />
      <div style={{...center, top: 1215}}>
        <Reveal delay={10}>
          <Headline size={84}>
            Magnesium <Em>Bath Flakes</Em>
          </Headline>
        </Reveal>
        <Reveal delay={20} style={{marginTop: 30}}>
          <div style={{fontFamily: SANS, fontSize: 44, color: C.cream, letterSpacing: '0.04em'}}>1 kg · €24,95</div>
        </Reveal>
      </div>
    </Scene>

    <Scene from={390} dur={60}>
      <EndCard />
    </Scene>
  </AbsoluteFill>
);
