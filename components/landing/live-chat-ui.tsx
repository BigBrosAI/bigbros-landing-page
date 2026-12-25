"use client";

import { motion } from 'framer-motion';
import { Check, CheckCheck, ChevronDown, LayoutTemplate, Paperclip, Search, Send, Smile, UserPlus } from 'lucide-react';
import { cn } from '@/lib/utils';

/*
 * Pieces of the dashboard's Live chat screen, shared by the landing page demos so
 * they always look the same. Mirrors frontend-main-v2: live-chat/page.tsx, Bubble.tsx
 * and AssignConversationControl.tsx. Demo data only.
 */

const tints = [
  ['#dcfce7', '#166534'],
  ['#ecfccb', '#3f6212'],
  ['#fef3c7', '#92400e'],
  ['#e4eae6', '#334139'],
  ['#ccfbf1', '#115e59'],
  ['#ffedd5', '#9a3412'],
];

export function ChatAvatar({ name, tint = 0, size = 40 }: { name: string; tint?: number; size?: number }) {
  const [background, color] = tints[tint % tints.length];
  return (
    <span className="flex shrink-0 select-none items-center justify-center rounded-full font-semibold" style={{ width: size, height: size, background, color, fontSize: size * 0.38 }}>
      {name[0]}
    </span>
  );
}

/** Heading, search and tabs above the list. `filters` adds the assignment chips. */
export function ChatListHeader({ filters, compact }: { filters?: boolean; compact?: boolean }) {
  return (
    <div className={cn('shrink-0 border-b border-dash-200', compact ? 'space-y-2 px-3 pb-2.5 pt-3' : 'space-y-2.5 px-4 pb-3 pt-3.5')}>
      <div className="flex items-center justify-between">
        <span className={cn('font-display font-bold tracking-tight text-dash-900', compact ? 'text-[15px]' : 'text-lg')}>Live chat</span>
        <span className="flex items-center gap-1.5 text-xs font-medium text-dash-600">
          <span className="relative flex h-2 w-2">
            <span className="animate-soft-ping absolute inset-0 rounded-full bg-brand-500" />
            <span className="relative h-2 w-2 rounded-full bg-brand-500" />
          </span>
          Online
        </span>
      </div>
      <div className={cn('flex items-center gap-2 rounded-full bg-dash-100 px-3 text-dash-500', compact ? 'h-8 text-[12px]' : 'h-9 text-[12.5px]')}>
        <Search className="h-3.5 w-3.5 shrink-0" />
        <span className="truncate">Search name, number or @username</span>
      </div>
      <div className="flex rounded-full bg-dash-100 p-1 text-center text-[12px] font-semibold leading-6">
        <span className="flex-1 rounded-full bg-white text-brand-800 shadow-card">Active</span>
        <span className="flex-1 text-dash-600">History</span>
      </div>
      {filters && (
        <div className="flex gap-1.5 text-[11.5px] font-semibold">
          {['All', 'Unassigned', 'Mine', 'Unread'].map((f, i) => (
            <span key={f} className={cn('rounded-full border px-2.5 py-1', i ? 'border-dash-200 bg-white text-dash-600' : 'border-brand-200 bg-brand-50 text-brand-800')}>
              {f}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

export function ChatRow({
  name,
  text,
  time,
  tint,
  unread = 0,
  owner,
  selected,
  compact,
}: {
  name: string;
  text: string;
  time: string;
  tint: number;
  unread?: number;
  owner?: 'You' | 'Assigned';
  selected?: boolean;
  compact?: boolean;
}) {
  return (
    <div className={cn('flex items-center rounded-xl transition-colors duration-300', compact ? 'gap-2.5 px-2 py-2' : 'gap-3 px-3 py-2.5', selected && 'bg-brand-50')}>
      <ChatAvatar name={name} tint={tint} size={compact ? 36 : 42} />
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-2">
          <span className={cn('truncate text-dash-900', compact ? 'text-[13px]' : 'text-sm', unread ? 'font-bold' : 'font-semibold')}>{name}</span>
          <span className={cn('shrink-0 text-[11px] tabular-nums', unread ? 'font-semibold text-brand-700' : 'text-dash-500')}>{time}</span>
        </span>
        <span className="mt-0.5 flex h-5 items-center justify-between gap-1.5">
          <span className={cn('min-w-0 flex-1 truncate', compact ? 'text-[12px]' : 'text-[13px]', unread ? 'text-dash-800' : 'text-dash-500')}>{text}</span>
          {owner && (
            <motion.span
              key={owner}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 480, damping: 24 }}
              className="shrink-0 rounded-full bg-brand-50 px-2 py-0.5 text-[10.5px] font-semibold text-brand-800 ring-1 ring-inset ring-brand-100"
            >
              {owner}
            </motion.span>
          )}
          {unread > 0 && (
            <motion.span
              key={`n${unread}`}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 520, damping: 20 }}
              className="flex h-[18px] min-w-[18px] shrink-0 items-center justify-center rounded-full bg-brand-700 px-1 text-[10.5px] font-bold tabular-nums text-white"
            >
              {unread}
            </motion.span>
          )}
        </span>
      </span>
    </div>
  );
}

/** Button in the conversation header: "Assign", or who has the chat. */
export function AssignButton({ to, open }: { to?: string; open?: boolean }) {
  return (
    <motion.span
      key={to ?? 'none'}
      initial={{ scale: 0.92, opacity: 0.4 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 460, damping: 24 }}
      className={cn(
        'flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border px-3 text-[12px] font-semibold',
        to ? 'border-brand-100 bg-brand-50 text-brand-800' : 'border-dash-200 bg-white text-dash-800 shadow-card'
      )}
    >
      {to ? <Check className="h-3.5 w-3.5" /> : <UserPlus className="h-3.5 w-3.5" />}
      {to ? `Assigned to ${to}` : 'Assign'}
      <ChevronDown className={cn('h-3 w-3 opacity-60 transition-transform', open && 'rotate-180')} />
    </motion.span>
  );
}

export function ChatHeader({ name, tint, phone, children, compact }: { name: string; tint: number; phone: string; children?: React.ReactNode; compact?: boolean }) {
  return (
    <div className={cn('relative z-20 flex shrink-0 items-center gap-2.5 border-b border-dash-200 bg-white', compact ? 'h-14 px-3' : 'h-[60px] px-4')}>
      <ChatAvatar name={name} tint={tint} size={compact ? 34 : 38} />
      <div className="min-w-0 flex-1 leading-tight">
        <p className={cn('truncate font-semibold text-dash-900', compact ? 'text-[13.5px]' : 'text-[15px]')}>{name}</p>
        <p className="mt-0.5 truncate text-[11.5px] text-dash-500">
          {!compact && <>{phone} · </>}
          <span className="text-brand-700">Reply window open</span>
        </p>
      </div>
      {children}
    </div>
  );
}

/** Message area on the dashboard's mint background. Content sticks to the bottom. */
export function ChatThread({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn('relative min-h-0 flex-1 overflow-hidden bg-[#eaf1ec]', className)}>
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]">
        <defs>
          <pattern id="live-chat-doodle" width="90" height="90" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#0b1f17" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 14c0-3 4-5 6-1 2-4 6-2 6 1 0 4-6 7-6 7s-6-3-6-7z" />
              <circle cx="62" cy="18" r="6" />
              <path d="M44 50h18v10H52l-4 4v-4h-4z" />
              <path d="M74 66l3 6 6 1-4 4 1 6-6-3-6 3 1-6-4-4 6-1z" />
              <path d="M10 56l6-6 6 6-6 6z" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#live-chat-doodle)" />
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex flex-col px-5 pb-3">{children}</div>
    </div>
  );
}

export function DateSeparator({ children }: { children: React.ReactNode }) {
  return <span className="mx-auto mb-3 rounded-full bg-white px-3 py-1 text-[11.5px] font-medium text-dash-600 shadow-card">{children}</span>;
}

/**
 * One message. Its row grows open, so the messages above glide up to make room
 * instead of jumping. `still` renders it already in place.
 */
export function ChatBubble({
  children,
  me,
  tick,
  time,
  sentBy,
  still,
  compact,
}: {
  children: React.ReactNode;
  me?: boolean;
  tick?: 'sent' | 'delivered' | 'read';
  time: string;
  sentBy?: string;
  still?: boolean;
  compact?: boolean;
}) {
  const bg = me ? '#D9FDD3' : '#FFFFFF';
  return (
    <motion.div initial={still ? false : { height: 0 }} animate={{ height: 'auto' }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}>
      <motion.div
        initial={still ? false : { opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28, delay: 0.06 }}
        style={{ transformOrigin: me ? '100% 100%' : '0% 100%' }}
        className={cn('flex pb-2', me ? 'justify-end' : 'justify-start')}
      >
        <div
          className={cn(
            'relative max-w-[82%] px-2.5 pb-1 pt-1.5 text-[#111B21] shadow-[0_1px_0.5px_rgba(11,20,26,0.13)]',
            compact ? 'text-[12.5px] leading-[1.35]' : 'text-[14px] leading-[19px]',
            me ? 'rounded-[7.5px] rounded-br-none' : 'rounded-[7.5px] rounded-bl-none'
          )}
          style={{ background: bg }}
        >
          <svg aria-hidden viewBox="0 0 8 13" className={cn('absolute bottom-0 h-[13px] w-2', me ? '-right-2' : '-left-2')} fill={bg}>
            <path d={me ? 'M0 13H5L8 13L0 0z' : 'M8 13H3L0 13L8 0z'} />
          </svg>
          {children}
          <span className="mt-0.5 flex items-center justify-end gap-2 text-[10.5px] leading-4 text-[#667781]">
            {sentBy && <span className="mr-auto whitespace-nowrap font-semibold text-brand-700">Sent by: {sentBy}</span>}
            <span className="flex items-center gap-1 tabular-nums">
              {time}
              {tick &&
                (tick === 'sent' ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <CheckCheck className={cn('h-[15px] w-[15px] transition-colors duration-300', tick === 'read' && 'text-[#53BDEB]')} />
                ))}
            </span>
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ChatComposer({ typed, focused, sending, compact }: { typed: string; focused?: boolean; sending?: boolean; compact?: boolean }) {
  const icon = compact ? 'h-4 w-4' : 'h-[18px] w-[18px]';
  return (
    <div className={cn('flex shrink-0 items-center gap-2 border-t border-dash-200 bg-white', compact ? 'p-2.5' : 'px-4 py-3')}>
      <div
        data-cur="input"
        className={cn(
          'flex min-w-0 flex-1 items-center rounded-3xl border bg-white transition-shadow duration-200',
          compact ? 'h-10 gap-2 px-3' : 'h-11 gap-3 px-3.5',
          focused || typed ? 'border-brand-500 ring-4 ring-brand-500/15' : 'border-dash-300'
        )}
      >
        <Smile className={cn('shrink-0 text-dash-500', icon)} />
        <Paperclip className={cn('shrink-0 text-dash-500', icon)} />
        <LayoutTemplate className={cn('shrink-0 text-dash-500', icon)} />
        {/* the end of a long reply stays in view while it is typed */}
        <span className={cn('flex min-w-0 flex-1 overflow-hidden whitespace-nowrap', compact ? 'text-[12.5px]' : 'text-[14px]', typed && 'justify-end')}>
          {typed ? (
            <span className="mr-auto text-dash-900">
              {typed}
              <span className="ml-px inline-block h-4 w-px translate-y-[3px] animate-pulse bg-brand-700" />
            </span>
          ) : (
            <span className="truncate text-dash-500">Type a message, or / for templates</span>
          )}
        </span>
      </div>
      <motion.span
        data-cur="send"
        animate={{ scale: sending ? 0.84 : 1 }}
        transition={{ type: 'spring', stiffness: 600, damping: 22 }}
        className={cn('flex shrink-0 items-center justify-center rounded-full bg-brand-700 text-white transition-opacity duration-200', compact ? 'h-9 w-9' : 'h-10 w-10', typed || sending ? 'opacity-100' : 'opacity-50')}
      >
        <Send className={icon} />
      </motion.span>
    </div>
  );
}
