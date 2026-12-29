"use client";

import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BrandIcon } from '@/components/landing/brand-icon';
import { siteConfig } from '@/lib/site';

/**
 * Floating "Chat on WhatsApp" button — appears after a little scroll. The icon keeps a
 * fixed 56px square at the right edge, so the button rests as a true circle and the
 * label opens to its left on hover or keyboard focus.
 */
export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  const reduce = useReducedMotion();
  const hidden = reduce ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 12 };
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  const href = `https://wa.me/${siteConfig.whatsapp.number}?text=${encodeURIComponent('Hi BigBrosAI, I’d like to know more.')}`;
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with BigBrosAI on WhatsApp"
          initial={hidden}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ ...hidden, transition: { duration: 0.15 } }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
          className="group fixed bottom-5 right-5 z-40 flex h-14 items-center rounded-full bg-brand-700 text-white shadow-[0_0_0_2px_#fff,0_10px_24px_-8px_rgba(11,46,35,0.5)] transition-colors duration-200 hover:bg-brand-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700 sm:bottom-6 sm:right-6"
        >
          <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-out-expo group-focus-visible:grid-cols-[1fr] motion-reduce:transition-none [@media(hover:hover)]:group-hover:grid-cols-[1fr]">
            <span className="overflow-hidden whitespace-nowrap text-[15px] font-semibold">
              <span className="block pl-5">Chat with us</span>
            </span>
          </span>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center">
            <BrandIcon slug="whatsapp" color="#fff" className="h-7 w-7" />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
