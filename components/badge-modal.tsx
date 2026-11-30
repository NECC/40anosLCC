"use client";

import { type CSSProperties, useCallback, useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  FaAward,
  FaCode,
  FaHandshake,
  FaLock,
  FaMicrochip,
  FaMicrophoneLines,
  FaMoon,
  FaRocket,
  FaUsers,
  FaXmark,
} from "react-icons/fa6";

export interface BookletBadge {
  id: string;
  title: string;
  day: string;
  icon: IconType;
  earned: boolean;
}

// Dados de placeholder, a substituir pelos dados reais da API
const PLACEHOLDER_BADGES: BookletBadge[] = [
  {
    id: "1",
    title: "Welcome to the story",
    day: "March 1",
    icon: FaRocket,
    earned: true,
  },
  {
    id: "2",
    title: "Full house talk",
    day: "March 1",
    icon: FaMicrophoneLines,
    earned: true,
  },
  {
    id: "3",
    title: "Hands on keyboard",
    day: "March 2",
    icon: FaCode,
    earned: true,
  },
  {
    id: "4",
    title: "Stand explorer",
    day: "March 2",
    icon: FaHandshake,
    earned: true,
  },
  {
    id: "5",
    title: "Night owl",
    day: "March 2",
    icon: FaMoon,
    earned: true,
  },
  {
    id: "6",
    title: "Workshop master",
    day: "March 3",
    icon: FaMicrochip,
    earned: false,
  },
  {
    id: "7",
    title: "Community spirit",
    day: "March 3",
    icon: FaUsers,
    earned: false,
  },
  {
    id: "8",
    title: "The last chapter",
    day: "March 3",
    icon: FaAward,
    earned: false,
  },
];

const BOOKLET_CSS = `
@keyframes booklet-fade { from { opacity: 0 } to { opacity: 1 } }
@keyframes booklet-fade-out { to { opacity: 0 } }
@keyframes booklet-rise {
  from { opacity: 0; transform: translateY(40px) scale(0.96) }
  to { opacity: 1; transform: none }
}
@keyframes booklet-rise-out {
  to { opacity: 0; transform: translateY(20px) scale(0.98) }
}
@keyframes booklet-sticker {
  0% { opacity: 0; transform: scale(0.7) rotate(-6deg) }
  60% { opacity: 1; transform: scale(1.05) rotate(1deg) }
  100% { opacity: 1; transform: none }
}
@keyframes booklet-bar { from { width: 0 } }

.booklet-backdrop { animation: booklet-fade 220ms ease-out both }
.booklet-backdrop[data-closing="true"] { animation: booklet-fade-out 200ms ease-in both }
.booklet-panel { animation: booklet-rise 420ms cubic-bezier(0.2, 0.9, 0.3, 1) both }
.booklet-panel[data-closing="true"] { animation: booklet-rise-out 200ms ease-in both }
.booklet-sticker {
  animation: booklet-sticker 500ms cubic-bezier(0.2, 0.9, 0.3, 1) both;
  animation-delay: calc(var(--i) * 70ms + 250ms);
}
.booklet-bar { animation: booklet-bar 800ms ease-out 450ms both }

@media (prefers-reduced-motion: reduce) {
  .booklet-backdrop, .booklet-panel, .booklet-sticker, .booklet-bar {
    animation: none !important;
  }
}
`;

interface BadgeModalProps {
  onClose: () => void;
  badges?: BookletBadge[];
}

export function BadgeModal({
  onClose,
  badges = PLACEHOLDER_BADGES,
}: BadgeModalProps) {
  const [closing, setClosing] = useState(false);

  const requestClose = useCallback(() => {
    setClosing(true);
    window.setTimeout(onClose, 200);
  }, [onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [requestClose]);

  const total = badges.length;
  const earned = badges.filter((b) => b.earned).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center font-manrope sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booklet-title"
    >
      <style>{BOOKLET_CSS}</style>
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close badge booklet"
        onClick={requestClose}
        data-closing={closing}
        className="booklet-backdrop absolute inset-0 cursor-default bg-[#020A0F]/80 backdrop-blur-sm"
      />

      <div
        data-closing={closing}
        className="booklet-panel relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#081A24] shadow-[0_0_80px_rgba(0,180,240,0.12)] sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 p-6 sm:p-8">
          <div>
            <h2
              id="booklet-title"
              className="font-space-grotesk text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              Your badge booklet
            </h2>
            <p className="mt-2 font-manrope text-sm text-[#8BA3B5]">
              {earned} of {total} collected across the three days.
            </p>
            <div
              className="mt-4 h-1 w-48 overflow-hidden rounded-full bg-white/[0.08]"
              aria-hidden
            >
              <div
                className="booklet-bar h-full rounded-full bg-[#00B4F0]"
                style={{ width: `${Math.round((earned / total) * 100)}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            autoFocus
            onClick={requestClose}
            aria-label="Close"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-[#8BA3B5] transition hover:border-white/40 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
          >
            <FaXmark />
          </button>
        </div>

        <ul className="grid grid-cols-1 gap-4 overflow-y-auto p-6 sm:grid-cols-2 sm:p-8">
          {badges.map(({ id, title, day, icon: Icon, earned: got }, index) =>
            got ? (
              <li
                key={id}
                style={{ "--i": index } as CSSProperties}
                className="booklet-sticker flex items-center gap-4 rounded-2xl border border-[#00B4F0]/25 bg-[#00B4F0]/[0.06] p-4"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#00B4F0] to-[#0077A8] text-2xl text-[#051118] shadow-[0_0_24px_rgba(0,180,240,0.35)]">
                  <Icon />
                </span>
                <div className="min-w-0">
                  <h3 className="font-space-grotesk font-semibold tracking-tight text-white">
                    {title}
                  </h3>
                  <p className="mt-1 font-manrope text-sm text-[#8BA3B5]">
                    {day}
                  </p>
                </div>
              </li>
            ) : (
              <li
                key={id}
                style={{ "--i": index } as CSSProperties}
                className="booklet-sticker flex items-center gap-4 rounded-2xl border border-dashed border-white/15 p-4"
              >
                <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-dashed border-white/20 text-lg text-[#8BA3B5]/60">
                  <FaLock />
                </span>
                <div className="min-w-0">
                  <h3 className="font-space-grotesk font-semibold tracking-tight text-[#8BA3B5]">
                    {title}
                  </h3>
                  <p className="mt-1 font-manrope text-sm text-[#8BA3B5]/70">
                    {day} • Not unlocked yet
                  </p>
                </div>
              </li>
            ),
          )}
        </ul>
      </div>
    </div>
  );
}