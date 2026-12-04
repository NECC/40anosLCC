"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaLinkedinIn, FaUser, FaXmark } from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";

import { Speaker } from "@/types";

export type SpeakerCardData = Speaker & {
  image?: string | null;
  role?: string | null;
  company?: string | null;
  linkedin?: string | null;
  bio?: string | null;
};

export const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
} as const;

export default function SpeakerCard({ speaker }: { speaker: SpeakerCardData }) {
  const [open, setOpen] = useState(false);

  const activity = speaker.activities[0] as
    | { startDate?: string; title?: string; name?: string }
    | undefined;
  const talk = activity?.title ?? activity?.name;

  const toggle = () => setOpen((o) => !o);

  return (
    <motion.li variants={cardVariants} className="h-full">
      <div
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={
          open ? `Fechar bio de ${speaker.name}` : `Ver bio de ${speaker.name}`
        }
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
          if (e.key === "Escape") setOpen(false);
        }}
        className={`group relative flex h-full cursor-pointer flex-col overflow-hidden rounded-md border-2 bg-[#081c27] p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a8e8] ${
          open
            ? "border-[#00a8e8]/60"
            : "border-[#00a8e8]/25 hover:border-[#00a8e8]/60"
        }`}
      >
        {/* ---------------------- CONTEÚDO (fica desfocado) ---------------------- */}
        <motion.div
          className="flex h-full flex-col"
          animate={{
            filter: open ? "blur(6px)" : "blur(0px)",
            opacity: open ? 0.35 : 1,
            scale: open ? 0.98 : 1,
          }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          aria-hidden={open}
        >
          <div className="relative aspect-[8/7] overflow-hidden rounded-sm bg-linear-to-br from-gray-300 to-gray-400">
            {speaker.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={speaker.image}
                alt={speaker.name}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <FaUser
                aria-hidden
                className="absolute bottom-0 left-1/2 size-[78%] -translate-x-1/2 translate-y-[6%] text-gray-500/80"
              />
            )}

            {speaker.linkedin && (
              <a
                href={speaker.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? -1 : 0}
                onClick={(e) => e.stopPropagation()}
                aria-label={`LinkedIn de ${speaker.name}`}
                className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-sm bg-gray-800/80 text-gray-200 transition-colors hover:bg-[#0a66c2] hover:text-white"
              >
                <FaLinkedinIn size={10} />
              </a>
            )}
          </div>

          <div className="flex flex-1 flex-col px-1.5 pt-2 pb-1.5 sm:px-3 sm:pt-3 sm:pb-2">
            {speaker.role && (
              <p className="truncate font-manrope text-[9px] font-bold tracking-wider text-[#00a8e8] uppercase sm:text-[10px]">
                {speaker.role}
              </p>
            )}

            <div className="mt-1 flex items-start justify-between gap-2">
              <p className="truncate font-manrope text-sm font-medium text-white sm:text-base">
                {speaker.name}
              </p>
              <GoArrowUpRight
                aria-hidden
                className="mt-0.5 shrink-0 text-[#00a8e8] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:mt-1"
                size={12}
              />
            </div>

            {speaker.company && (
              <p className="truncate font-manrope text-[11px] text-gray-400 sm:text-xs">
                {speaker.company}
              </p>
            )}

            <div className="mt-auto pt-2 sm:pt-3">
              <div className="min-h-10 border-t border-gray-800 pt-2 font-manrope text-[11px] leading-snug text-gray-300 sm:min-h-12 sm:pt-3 sm:text-xs">
                <p className="line-clamp-2" title={talk}>
                  {talk}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ----------------------------- BIO ----------------------------- */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="bio"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col bg-[#06151D]/40 p-3 sm:p-4"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {speaker.role && (
                    <p className="truncate font-manrope text-[9px] font-bold tracking-wider text-[#00a8e8] uppercase sm:text-[10px]">
                      {speaker.role}
                    </p>
                  )}
                  <p className="mt-1 truncate font-manrope text-sm font-medium text-white sm:text-base">
                    {speaker.name}
                  </p>
                </div>
                <FaXmark
                  aria-hidden
                  className="mt-0.5 shrink-0 text-gray-400 transition-colors group-hover:text-white"
                  size={12}
                />
              </div>

              <span className="mt-2 h-px w-full shrink-0 bg-[#00a8e8]/30 sm:mt-3" />

              {/* Bio com scroll se for maior do que o cartão */}
              <div className="mt-2 min-h-0 flex-1 overflow-y-auto pr-1 font-manrope text-[11px] leading-relaxed whitespace-pre-line text-gray-200 [scrollbar-color:#00a8e8_transparent] [scrollbar-width:thin] sm:mt-3 sm:text-xs">
                {speaker.bio || (
                  <span className="text-gray-400 italic">Bio coming soon.</span>
                )}
              </div>

              {speaker.linkedin && (
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-2 inline-flex items-center gap-1.5 self-start font-manrope text-[11px] font-semibold text-[#00a8e8] transition-colors hover:text-white sm:mt-3 sm:text-xs"
                >
                  <FaLinkedinIn size={11} />
                  LinkedIn
                </a>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.li>
  );
}