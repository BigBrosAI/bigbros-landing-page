"use client";

import { AnimatePresence, motion } from 'framer-motion';
import { AssignButton, ChatBubble, ChatComposer, ChatHeader, ChatListHeader, ChatRow, ChatThread, DateSeparator } from '@/components/landing/live-chat-ui';
import { useClock } from '@/components/landing/use-clock';
import { cn } from '@/lib/utils';

/* The dashboard's Live chat, playing one conversation per loop. Demo data, not real customers. */
const agents = ['Priya', 'Arjun', 'Meera'];

const chats = [
  { who: 'Rahul K.', phone: '+91 98•••• 4410', text: 'Hi, where is my order #2231?', reply: 'Hi Rahul! It’s out for delivery and will reach you by 6 pm today 🚚', thanks: 'Great, thanks!' },
  { who: 'Sana M.', phone: '+91 97•••• 1805', text: 'Do you ship to Pune?', reply: 'Yes! We deliver across Pune in 2–3 days, free over ₹999.', thanks: 'Perfect 🙌' },
  { who: 'Imran S.', phone: '+91 99•••• 7362', text: 'Payment failed but money got deducted', reply: 'Sorry Imran! It auto-refunds within 24 hours. I’ve flagged it for you.', thanks: 'Okay, thank you' },
  { who: 'Neha P.', phone: '+91 90•••• 2948', text: 'Is cash on delivery available?', reply: 'Yes, COD is available for your pincode 👍', thanks: 'Ordering now!' },
];

const CYCLE = 10000;
const T = { arrive: 500, open: 1800, assign: 2600, type: 3300, charMs: 32 };

export function InboxDemo() {
  const { ref, t, loop } = useClock(CYCLE, 9500);
  const n = loop + 6; // start mid-shift so the list is already populated
  const chat = (k: number) => ({ ...chats[k % chats.length], tint: k % chats.length, agent: agents[k % agents.length], key: k });
  const cur = chat(n);

  const send = T.type + cur.reply.length * T.charMs + 350;
  const thanks = send + 1900;
  const arrived = t >= T.arrive;
  const open = t >= T.open;
  const typed = t >= T.type && t < send ? cur.reply.slice(0, Math.floor((t - T.type) / T.charMs)) : '';
  const tick = t >= send + 1000 ? 'read' : t >= send + 450 ? 'delivered' : 'sent';

  // The oldest row is the same customer who writes in next, so it leaves as the new one arrives.
  const list = (arrived ? [0, 1, 2, 3] : [1, 2, 3, 4]).map((k) => chat(n - k));
  const conv = open ? cur : chat(n - 1);
  const live = conv.key === n;

  return (
    <div
      ref={ref}
      role="img"
      aria-label="Live chat in the BigBrosAI dashboard: a new message arrives, is assigned to a teammate and gets a reply"
      className="relative h-[27rem] overflow-hidden rounded-[1.25rem] border border-dash-200 bg-white text-left shadow-lift sm:grid sm:grid-cols-[14.5rem_minmax(0,1fr)]"
    >
      {/* On phones the dashboard shows the list or the chat, never both; so does this. */}
      <div className={cn('flex min-h-0 flex-col border-dash-200 bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] max-sm:absolute max-sm:inset-0 sm:border-r', open && 'max-sm:-translate-x-1/4')}>
        <ChatListHeader compact />
        <ul className="relative min-h-0 flex-1 overflow-hidden p-1.5">
          <AnimatePresence initial={false} mode="popLayout">
            {list.map((c, i) => {
              const isCur = c.key === n;
              const replied = !isCur || t >= send;
              const thanked = !isCur || t >= thanks;
              return (
                <motion.li
                  key={c.key}
                  layout
                  initial={{ opacity: 0, y: -24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.15 } }}
                  transition={{ type: 'spring', stiffness: 340, damping: 32 }}
                  className="mb-0.5"
                >
                  <ChatRow
                    compact
                    name={c.who}
                    tint={c.tint}
                    text={thanked ? c.thanks : replied ? c.reply : c.text}
                    time={isCur ? '10:24' : `10:${String(22 - (n - c.key) * 4).padStart(2, '0')}`}
                    unread={isCur && !open ? 1 : 0}
                    owner={!isCur || t >= T.assign ? (c.agent === 'Priya' ? 'You' : 'Assigned') : undefined}
                    selected={c.key === conv.key && (open || i < 2)}
                  />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      </div>

      <div
        className={cn(
          'flex min-h-0 min-w-0 flex-col bg-white transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] max-sm:absolute max-sm:inset-0',
          !open && 'max-sm:translate-x-full'
        )}
      >
        <ChatHeader compact name={conv.who} tint={conv.tint} phone={conv.phone}>
          <AssignButton to={!live || t >= T.assign ? (conv.agent === 'Priya' ? 'you' : conv.agent) : undefined} />
        </ChatHeader>
        <ChatThread>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={conv.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex flex-col">
              <DateSeparator>Today</DateSeparator>
              <ChatBubble compact still time="10:24">{conv.text}</ChatBubble>
              {(!live || t >= send) && (
                <ChatBubble compact still={!live} me time="10:25" tick={live ? tick : 'read'} sentBy={conv.agent}>
                  {conv.reply}
                </ChatBubble>
              )}
              {(!live || t >= thanks) && <ChatBubble compact still={!live} time="10:26">{conv.thanks}</ChatBubble>}
            </motion.div>
          </AnimatePresence>
        </ChatThread>
        <ChatComposer compact typed={typed} focused={live && t >= T.type - 300 && t < send} sending={live && t >= send - 160 && t < send + 60} />
      </div>
    </div>
  );
}
