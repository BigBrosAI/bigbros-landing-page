"use client";

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Container } from '@/components/site/primitives';
import { Reveal } from '@/components/site/reveal';
import { Scene, type SceneName } from '@/components/site/scene';
import { Kicker } from '@/components/landing/kicker';
import { BrandTile, type BrandSlug } from '@/components/landing/brand-icon';

const steps = [
  {
    scene: 'connected' as SceneName,
    brands: ['meta', 'whatsapp'] as BrandSlug[],
    title: 'Connect your number',
    body: 'Sign up, link your Meta business account and register a WhatsApp number on the official Business API — guided, from your browser.',
  },
  {
    scene: 'day2' as SceneName,
    brands: ['whatsapp'] as BrandSlug[],
    title: 'Set up templates & flows',
    body: 'Write message templates and submit them for approval, invite your team, and build chatbot flows for the questions you get every day.',
  },
  {
    scene: 'results' as SceneName,
    brands: ['shopify', 'woocommerce', 'googlesheets'] as BrandSlug[],
    title: 'Launch and reply',
    body: 'Send your first broadcast, connect your store, and answer every chat from the shared inbox — with AI covering the routine ones.',
  },
];

export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  return (
    <section id="how-it-works" className="scroll-mt-16 border-t border-border py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <Kicker>How it works</Kicker>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:text-5xl">
              Live on WhatsApp in an afternoon.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-600">
              No code needed to get started. Developers can plug in the API and webhooks whenever they’re ready.
            </p>
          </Reveal>
        </div>

        <ol ref={ref} className="relative space-y-6 pl-14 sm:pl-16">
          <span aria-hidden className="absolute bottom-6 left-[1.2rem] top-6 w-px bg-border sm:left-[1.45rem]" />
          <motion.span
            aria-hidden
            className="absolute bottom-6 left-[1.2rem] top-6 w-px origin-top bg-brand-600 sm:left-[1.45rem]"
            style={reduce ? { scaleY: 1 } : { scaleY }}
          />
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="relative">
              <span className="absolute -left-14 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-brand-100 font-display text-base font-extrabold text-brand-800 ring-4 ring-background sm:-left-16 sm:h-12 sm:w-12">
                {i + 1}
              </span>
              <div className="overflow-hidden rounded-3xl border border-border bg-card">
                <div className="mint-panel px-4 py-3">
                  <Scene name={s.scene} className="mx-auto max-w-[26rem]" />
                </div>
                <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-xl font-bold tracking-tight">{s.title}</h3>
                  <span className="flex shrink-0 -space-x-1.5">
                    {s.brands.map((b) => (
                      <BrandTile key={b} slug={b} size={26} className="ring-2 ring-card" />
                    ))}
                  </span>
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-ink-600">{s.body}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </Container>
    </section>
  );
}
