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
  '--s': `${[9, 14, 7, 11, 17, 8][i % 6]}px`,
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
  return (
    <svg aria-hidden viewBox="0 0 54 44" className="xmas xmas-hat">
      <path d="M9 32C11 15 21 4 33 5c8 .7 13 7 14 17-4-5-8-6-11-5 4 4 7 9 8 15Z" fill="#d6323c" />
      <path d="M36 17c4 4 7 9 8 15H33c1-6 1-11 3-15Z" fill="#a81f2a" />
      <rect x="5" y="29" width="43" height="12" rx="6" fill="#fff" stroke="#9db8ab" strokeWidth="1.8" />
      <circle cx="47" cy="23" r="6" fill="#fff" stroke="#9db8ab" strokeWidth="1.8" />
    </svg>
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

/** A sleigh bringing messages across the top of the hero. */
export function Sleigh() {
  return (
    <div aria-hidden className="xmas xmas-sleigh">
      <svg viewBox="0 0 300 96">
        <path d="M112 50Q160 62 214 48" fill="none" stroke="#7a4a2b" strokeWidth="2" />
        <g>
          <path d="M34 36h22v20H34z" fill="#15803d" /><path d="M43 36h5v20h-5z" fill="#eab044" />
          <path d="M57 22h30a7 7 0 0 1 7 7v13a7 7 0 0 1-7 7H72l-9 8v-8h-6a7 7 0 0 1-7-7V29a7 7 0 0 1 7-7Z" fill="#fff" stroke="#15803d" strokeWidth="2.5" />
          <circle cx="63" cy="36" r="2.6" fill="#15803d" /><circle cx="72" cy="36" r="2.6" fill="#15803d" /><circle cx="81" cy="36" r="2.6" fill="#15803d" />
          <path d="M14 32c9-2 12 5 13 16h62c9 0 13-4 15-12 8 0 11 6 8 15-4 15-15 23-33 23H42C22 74 15 55 14 32Z" fill="#d6323c" />
          <path d="M26 47h64" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
          <path d="M44 74v10M82 74v10M18 85h86c11 0 15-5 14-12" fill="none" stroke="#c98a1f" strokeWidth="4" strokeLinecap="round" />
        </g>
        <g fill="#9a6238" stroke="#9a6238" strokeLinecap="round" strokeLinejoin="round">
          <path d="M206 58l-14 14 4 11M214 59l-6 15 7 9M246 58l14 9-3 12M240 60l4 14 11 5" fill="none" strokeWidth="5" />
          <ellipse cx="226" cy="51" rx="25" ry="12" /><path d="M240 48l14-24 10 5-10 26Z" strokeWidth="3" />
          <path d="M251 22c2-9 12-10 19-4l12 6c4 3 2 8-3 8l-17 1c-7 0-12-4-11-11Z" strokeWidth="1" />
          <path d="M202 45l-7-5" strokeWidth="5" />
          <path d="M256 16c-1-8-6-9-9-14M254 9l-9-1M263 15c2-7 0-9 3-14M264 8l7-3" fill="none" stroke="#6b3f20" strokeWidth="2.8" />
        </g>
        <circle cx="269" cy="22" r="1.9" fill="#0b1f17" /><circle className="xmas-glow" cx="283" cy="28" r="4" fill="#e5484f" />
        <path d="M241 47l14 7" stroke="#d6323c" strokeWidth="5" strokeLinecap="round" /><path d="M213 41q12 8 26 0l-2 15q-11 6-22 0Z" fill="#d6323c" />
      </svg>
    </div>
  );
}

/** Snowy hills with the season's greeting, sitting on top of the footer. */
export function ChristmasBand() {
  return (
    <section aria-label="Season's greetings" className="xmas mint-band relative overflow-hidden pt-16 text-center sm:pt-20">
      <div aria-hidden className="xmas-layer"><Snow count={36} /></div>
      <div className="relative px-6">
        <p className="xmas-greeting font-display text-4xl font-extrabold tracking-[-0.03em] sm:text-5xl"><SeasonName /></p>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-600">Thank you for growing with BigBrosAI this year.</p>
      </div>
      <svg aria-hidden viewBox="0 0 1440 260" preserveAspectRatio="xMidYMax slice" className="relative -mb-px mt-2 block h-[190px] w-full sm:h-[260px]">
      <g transform="translate(130 150) scale(0.62)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#5aa97d" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#4c9a6f" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#5aa97d" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#4c9a6f" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#5aa97d" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#4c9a6f" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /></g><g transform="translate(330 140) scale(0.5)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#5aa97d" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#4c9a6f" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#5aa97d" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#4c9a6f" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#5aa97d" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#4c9a6f" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /></g><g transform="translate(1110 142) scale(0.55)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#5aa97d" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#4c9a6f" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#5aa97d" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#4c9a6f" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#5aa97d" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#4c9a6f" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /></g><g transform="translate(1330 150) scale(0.66)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#5aa97d" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#4c9a6f" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#5aa97d" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#4c9a6f" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#5aa97d" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#4c9a6f" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /></g><path d="M0 150C200 105 380 125 600 150S1060 120 1440 145V260H0Z" fill="#fff" opacity=".75" /><g transform="translate(210 196) scale(1.05)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#1b7a45" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#15683a" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#1b7a45" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#15683a" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#1b7a45" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#15683a" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /><circle className="xmas-glow" cx="-24" cy="-20" r="3.4" fill="#eab044" /><circle className="xmas-glow xmas-glow-b" cx="4" cy="-26" r="3.4" fill="#e5484f" /><circle className="xmas-glow" cx="26" cy="-18" r="3.4" fill="#fff3c4" /><circle className="xmas-glow xmas-glow-b" cx="-14" cy="-56" r="3.4" fill="#eab044" /><circle className="xmas-glow" cx="15" cy="-60" r="3.4" fill="#e5484f" /><circle className="xmas-glow xmas-glow-b" cx="-3" cy="-88" r="3.4" fill="#fff3c4" /><circle className="xmas-glow" cx="10" cy="-92" r="3.4" fill="#eab044" /><polygon points="0.0,-143.0 2.4,-137.2 8.6,-136.8 3.8,-132.8 5.3,-126.7 0.0,-130.0 -5.3,-126.7 -3.8,-132.8 -8.6,-136.8 -2.4,-137.2" fill="#eab044" /></g><g transform="translate(70 206) scale(0.85)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#1b7a45" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#15683a" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#1b7a45" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#15683a" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#1b7a45" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#15683a" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /><circle className="xmas-glow" cx="-24" cy="-20" r="3.4" fill="#eab044" /><circle className="xmas-glow xmas-glow-b" cx="4" cy="-26" r="3.4" fill="#e5484f" /><circle className="xmas-glow" cx="26" cy="-18" r="3.4" fill="#fff3c4" /><circle className="xmas-glow xmas-glow-b" cx="-14" cy="-56" r="3.4" fill="#eab044" /><circle className="xmas-glow" cx="15" cy="-60" r="3.4" fill="#e5484f" /><circle className="xmas-glow xmas-glow-b" cx="-3" cy="-88" r="3.4" fill="#fff3c4" /><circle className="xmas-glow" cx="10" cy="-92" r="3.4" fill="#eab044" /><polygon points="0.0,-143.0 2.4,-137.2 8.6,-136.8 3.8,-132.8 5.3,-126.7 0.0,-130.0 -5.3,-126.7 -3.8,-132.8 -8.6,-136.8 -2.4,-137.2" fill="#eab044" /></g><g transform="translate(545 192) scale(0.9)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#1b7a45" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#15683a" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#1b7a45" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#15683a" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#1b7a45" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#15683a" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /><circle className="xmas-glow" cx="-24" cy="-20" r="3.4" fill="#eab044" /><circle className="xmas-glow xmas-glow-b" cx="4" cy="-26" r="3.4" fill="#e5484f" /><circle className="xmas-glow" cx="26" cy="-18" r="3.4" fill="#fff3c4" /><circle className="xmas-glow xmas-glow-b" cx="-14" cy="-56" r="3.4" fill="#eab044" /><circle className="xmas-glow" cx="15" cy="-60" r="3.4" fill="#e5484f" /><circle className="xmas-glow xmas-glow-b" cx="-3" cy="-88" r="3.4" fill="#fff3c4" /><circle className="xmas-glow" cx="10" cy="-92" r="3.4" fill="#eab044" /><polygon points="0.0,-143.0 2.4,-137.2 8.6,-136.8 3.8,-132.8 5.3,-126.7 0.0,-130.0 -5.3,-126.7 -3.8,-132.8 -8.6,-136.8 -2.4,-137.2" fill="#eab044" /></g><g transform="translate(1230 196) scale(1.1)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#1b7a45" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#15683a" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#1b7a45" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#15683a" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#1b7a45" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#15683a" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /><circle className="xmas-glow" cx="-24" cy="-20" r="3.4" fill="#eab044" /><circle className="xmas-glow xmas-glow-b" cx="4" cy="-26" r="3.4" fill="#e5484f" /><circle className="xmas-glow" cx="26" cy="-18" r="3.4" fill="#fff3c4" /><circle className="xmas-glow xmas-glow-b" cx="-14" cy="-56" r="3.4" fill="#eab044" /><circle className="xmas-glow" cx="15" cy="-60" r="3.4" fill="#e5484f" /><circle className="xmas-glow xmas-glow-b" cx="-3" cy="-88" r="3.4" fill="#fff3c4" /><circle className="xmas-glow" cx="10" cy="-92" r="3.4" fill="#eab044" /><polygon points="0.0,-143.0 2.4,-137.2 8.6,-136.8 3.8,-132.8 5.3,-126.7 0.0,-130.0 -5.3,-126.7 -3.8,-132.8 -8.6,-136.8 -2.4,-137.2" fill="#eab044" /></g><g transform="translate(1375 206) scale(0.85)"><rect x="-6" y="-14" width="12" height="16" rx="2" fill="#7a4a2b" /><path d="M0 -72L44 -12Q0 -3 -44 -12Z" fill="#1b7a45" /><path d="M0 -72L44 -12Q22.0 -6 0 -7Z" fill="#15683a" /><path d="M0 -72L15.8 -50.4Q7.9 -55.4 0 -47.4Q-7.9 -55.4 -15.8 -50.4Z" fill="#fff" /><path d="M0 -104L35 -48Q0 -39 -35 -48Z" fill="#1b7a45" /><path d="M0 -104L35 -48Q17.5 -42 0 -43Z" fill="#15683a" /><path d="M0 -104L12.6 -83.8Q6.3 -88.8 0 -80.8Q-6.3 -88.8 -12.6 -83.8Z" fill="#fff" /><path d="M0 -132L25 -82Q0 -73 -25 -82Z" fill="#1b7a45" /><path d="M0 -132L25 -82Q12.5 -76 0 -77Z" fill="#15683a" /><path d="M0 -132L9.0 -114.0Q4.5 -119.0 0 -111.0Q-4.5 -119.0 -9.0 -114.0Z" fill="#fff" /><circle className="xmas-glow" cx="-24" cy="-20" r="3.4" fill="#eab044" /><circle className="xmas-glow xmas-glow-b" cx="4" cy="-26" r="3.4" fill="#e5484f" /><circle className="xmas-glow" cx="26" cy="-18" r="3.4" fill="#fff3c4" /><circle className="xmas-glow xmas-glow-b" cx="-14" cy="-56" r="3.4" fill="#eab044" /><circle className="xmas-glow" cx="15" cy="-60" r="3.4" fill="#e5484f" /><circle className="xmas-glow xmas-glow-b" cx="-3" cy="-88" r="3.4" fill="#fff3c4" /><circle className="xmas-glow" cx="10" cy="-92" r="3.4" fill="#eab044" /><polygon points="0.0,-143.0 2.4,-137.2 8.6,-136.8 3.8,-132.8 5.3,-126.7 0.0,-130.0 -5.3,-126.7 -3.8,-132.8 -8.6,-136.8 -2.4,-137.2" fill="#eab044" /></g><g transform="translate(588 190)"><rect x="0" y="-24" width="30" height="24" rx="3" fill="#d6323c" /><rect x="12.0" y="-24" width="6" height="24" fill="#fff" /><path d="M15.0 -24c-12-12-18-2 0 0c12-12 18-2 0 0Z" fill="none" stroke="#fff" strokeWidth="3" /></g><g transform="translate(622 192)"><rect x="0" y="-34" width="24" height="34" rx="3" fill="#eab044" /><rect x="9.0" y="-34" width="6" height="34" fill="#b4232c" /><path d="M12.0 -34c-12-12-18-2 0 0c12-12 18-2 0 0Z" fill="none" stroke="#b4232c" strokeWidth="3" /></g><g transform="translate(1150 189)"><rect x="0" y="-26" width="34" height="26" rx="3" fill="#15803d" /><rect x="14.0" y="-26" width="6" height="26" fill="#eab044" /><path d="M17.0 -26c-12-12-18-2 0 0c12-12 18-2 0 0Z" fill="none" stroke="#eab044" strokeWidth="3" /></g><g transform="translate(270 183)"><rect x="0" y="-22" width="28" height="22" rx="3" fill="#d6323c" /><rect x="11.0" y="-22" width="6" height="22" fill="#eab044" /><path d="M14.0 -22c-12-12-18-2 0 0c12-12 18-2 0 0Z" fill="none" stroke="#eab044" strokeWidth="3" /></g><g transform="translate(905 193)">
        <circle cx="0" cy="-22" r="27" fill="#fff" stroke="#d3e5db" strokeWidth="1.5" /><circle cx="0" cy="-62" r="19" fill="#fff" stroke="#d3e5db" strokeWidth="1.5" />
        <path d="M-25-32l-19-15m7 5-1-9M25-32l19-15m-7 5 1-9" stroke="#7a4a2b" strokeWidth="3" strokeLinecap="round" />
        <path d="M-17-49q17 9 34 0l1 7q-18 9-36 0Z" fill="#d6323c" /><path d="M8-42l9 0 3 20-9 1Z" fill="#b4232c" />
        <circle cx="-6" cy="-66" r="2.2" fill="#0b1f17" /><circle cx="7" cy="-66" r="2.2" fill="#0b1f17" /><path d="M0-62l15 4-15 2Z" fill="#ee8a2f" />
        <circle cx="0" cy="-30" r="2.2" fill="#0b1f17" /><circle cx="0" cy="-20" r="2.2" fill="#0b1f17" />
        <rect x="-18" y="-81" width="36" height="5" rx="2.5" fill="#0b2e23" /><rect x="-12" y="-101" width="24" height="21" rx="2" fill="#0b2e23" /><rect x="-12" y="-87" width="24" height="6" fill="#d6323c" />
      </g><path d="M0 200C240 172 460 186 720 196S1200 178 1440 200V260H0Z" fill="#fff" /><path d="M0 238C260 216 520 226 760 236S1240 220 1440 236V260H0Z" fill="#0B2E23" />
      </svg>
    </section>
  );
}
