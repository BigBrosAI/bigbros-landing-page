"use client";

import { useSyncExternalStore, type CSSProperties } from 'react';
import { Snowflake } from 'lucide-react';

/** Runs before first paint, so nothing flashes in. On 1-26 December: Christmas. 27 December-1 January: New Year. Then off until next year. */
export const christmasScript = `(function(){try{var d=new Date(),m=d.getMonth(),n=d.getDate(),h=document.documentElement;var s=m===11?(n<=26?'christmas':'newyear'):(m===0&&n===1?'newyear':'');if(!s)return;h.setAttribute('data-xmas',s);var off=false;try{off=localStorage.getItem('bb-christmas')==='off'}catch(e){}if(!off)h.setAttribute('data-xmas-on','')}catch(e){}})()`;

const EVENT = 'bb-christmas';
const subscribe = (cb: () => void) => {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
};
const isOn = () => document.documentElement.hasAttribute('data-xmas-on');

/** Lets people switch the decorations off; the choice is remembered on their device. */
export function ChristmasToggle({ className = '' }: { className?: string }) {
  const on = useSyncExternalStore(subscribe, isOn, () => true);
  const label = on ? 'Turn off festive theme' : 'Turn on festive theme';
  const toggle = () => {
    document.documentElement.toggleAttribute('data-xmas-on', !on);
    try {
      localStorage.setItem(EVENT, on ? 'off' : 'on');
    } catch {
      // Storage can be blocked; the switch still works for this page.
    }
    window.dispatchEvent(new Event(EVENT));
  };
  return (
    <button type="button" onClick={toggle} aria-pressed={on} aria-label="Festive theme" title={label} className={`xmas-toggle ${className}`}>
      <Snowflake aria-hidden width={18} height={18} />
    </button>
  );
}

// Fixed positions, so the server and the browser draw the same flakes.
const FLAKES = Array.from({ length: 36 }, (_, i) => ({
  left: `${(i * 37.3 + 4) % 100}%`,
  '--s': `${[13, 20, 10, 16, 27, 11][i % 6]}px`,
  '--o': [0.75, 0.55, 0.9, 0.7, 0.4, 0.85][i % 6],
  '--d': `${11 + ((i * 7) % 11)}s`,
  '--w': `-${(i * 5.7) % 21}s`,
  '--x': `${((i * 29) % 70) - 35}px`,
}));

export function Snow({ count = 24 }: { count?: number }) {
  return (
    <>
      {FLAKES.slice(0, count).map((style, i) => (
        <span key={i} className="xmas-flake" style={style as CSSProperties} />
      ))}
    </>
  );
}

export function ChristmasLights({ className = '' }: { className?: string }) {
  return <div aria-hidden className={`xmas xmas-lights ${className}`} />;
}

/** Snow, lights and a snowdrift behind the content of a panel. The panel must be positioned. */
export function ChristmasPanel({ count, lights = true, drift = true }: { count?: number; lights?: boolean; drift?: boolean }) {
  return (
    <div aria-hidden className="xmas xmas-layer">
      <Snow count={count} />
      {drift && <div className="xmas-drift" />}
      {lights && <div className="xmas-lights" />}
    </div>
  );
}

/** Santa hat for the logo mark; the parent must be positioned. */
export function SantaHat() {
  return <span aria-hidden className="xmas xmas-hat" />;
}

/** Baubles hanging from the top corners of a panel, on screens wide enough to leave room beside the text. */
export function Baubles() {
  return (
    <div aria-hidden className="xmas xmas-layer xmas-baubles">
      {['red', 'gold', 'green', 'gold', 'red', 'green'].map((color, i) => (
        <span key={i} style={{ '--img': `url(/images/christmas/bauble-${color}.webp)` } as CSSProperties} />
      ))}
    </div>
  );
}

export function SeasonName() {
  return (
    <>
      <span className="xmas-is-christmas">Merry Christmas</span>
      <span className="xmas-is-newyear">Happy New Year</span>
    </>
  );
}

/** A sleigh bringing messages across the top of the hero. The picture holds eight frames of the reindeer's gallop. */
export function Sleigh({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden className={`xmas xmas-sleigh ${className}`}>
      <div><span /></div>
    </div>
  );
}

const village = (name: string) => ({
  src: `/images/christmas/${name}.webp`,
  srcSet: `/images/christmas/${name}-sm.webp 1520w, /images/christmas/${name}.webp 2880w`,
  sizes: '(max-width: 945px) 945px, 100vw',
  width: 2880,
  height: 640,
  loading: 'lazy' as const,
  decoding: 'async' as const,
});

/** A snowy 3D village with the season's greeting, sitting on top of the footer. */
export function ChristmasBand() {
  return (
    <section aria-label="Season's greetings" className="xmas mint-band relative overflow-hidden pt-16 text-center sm:pt-20">
      <Sleigh className="sm:hidden" />
      <div className="relative px-6">
        <p className="xmas-greeting font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"><SeasonName /></p>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-600">Thank you for growing with BigBrosAI this year.</p>
      </div>
      {/* Plain images: the village is already sized and compressed, and lazy loading skips it entirely out of season. */}
      <div aria-hidden className="xmas-village">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...village('village')} alt="" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...village('village-lights')} alt="" className="xmas-glow" />
      </div>
      <div aria-hidden className="xmas-layer"><Snow count={36} /></div>
      <svg aria-hidden viewBox="0 0 1440 28" preserveAspectRatio="none" className="absolute inset-x-0 -bottom-px h-5 w-full sm:h-7">
        <path d="M0 14C260 -4 520 4 760 14S1240 -2 1440 12V28H0Z" fill="#0B2E23" />
      </svg>
    </section>
  );
}
