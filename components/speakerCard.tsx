"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { FaLinkedinIn, FaUser } from "react-icons/fa6";
import { GoArrowUpRight, GoArrowLeft } from "react-icons/go";

import { Speaker } from "@/types";

/**
 * Campos opcionais usados pelo cartão.
 * Ajusta os nomes (image, role, company, linkedin, bio, title) aos do teu tipo `Speaker`.
 */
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

const face =
  "flex flex-col rounded-md border-2 bg-[#081c27] p-1.5 [backface-visibility:hidden]";

export default function SpeakerCard({ speaker }: { speaker: SpeakerCardData }) {
  const [flipped, setFlipped] = useState(false);

  const activity = speaker.activities[0] as
    | { startDate?: string; title?: string; name?: string }
    | undefined;
  const talk = activity?.title ?? activity?.name;

  const toggle = () => setFlipped((f) => !f);

  return (
    <motion.li variants={cardVariants} className="h-full [perspective:1200px]">
      <motion.div
        role="button"
        tabIndex={0}
        aria-pressed={flipped}
        aria-label={
          flipped
            ? `Voltar ao cartão de ${speaker.name}`
            : `Ver bio de ${speaker.name}`
        }
        onClick={toggle}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle();
          }
        }}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="group relative h-full cursor-pointer rounded-md [transform-style:preserve-3d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a8e8]"
      >
        {/* ------------------------------ FRENTE ------------------------------ */}
        {/* A frente fica no fluxo normal e define a altura do cartão */}
        <div
          className={`${face} relative h-full border-[#00a8e8]/25 transition-colors group-hover:border-[#00a8e8]/60`}
          aria-hidden={flipped}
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
                tabIndex={flipped ? -1 : 0}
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
        </div>

        {/* ------------------------------ VERSO ------------------------------- */}
        <div
          className={`${face} absolute inset-0 border-[#00a8e8]/60 [transform:rotateY(180deg)]`}
          aria-hidden={!flipped}
        >
          <div className="flex h-full flex-col px-1.5 pt-2 pb-1.5 sm:px-3 sm:pt-3 sm:pb-2">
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
                {speaker.company && (
                  <p className="truncate font-manrope text-[11px] text-gray-400 sm:text-xs">
                    {speaker.company}
                  </p>
                )}
              </div>
              <GoArrowLeft
                aria-hidden
                className="mt-0.5 shrink-0 text-[#00a8e8] sm:mt-1"
                size={12}
              />
            </div>

            <span className="mt-2 h-px w-full shrink-0 bg-gray-800 sm:mt-3" />

            {/* Bio com scroll se for maior do que o cartão */}
            <div className="mt-2 min-h-0 flex-1 overflow-y-auto pr-1 font-manrope text-[11px] leading-relaxed whitespace-pre-line text-gray-300 [scrollbar-color:#00a8e8_transparent] [scrollbar-width:thin] sm:mt-3 sm:text-xs">
              {speaker.bio || (
                <span className="text-gray-500 italic">Bio coming soon.</span>
              )}
            </div>

            <div className="mt-2 flex items-center justify-between gap-2 border-t border-gray-800 pt-2 sm:mt-3">
              {speaker.linkedin ? (
                <a
                  href={speaker.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  tabIndex={flipped ? 0 : -1}
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 font-manrope text-[11px] font-semibold text-[#00a8e8] transition-colors hover:text-white sm:text-xs"
                >
                  <FaLinkedinIn size={11} />
                  LinkedIn
                </a>
              ) : (
                <span />
              )}
              <span className="font-manrope text-[10px] text-gray-500">
                Tap to flip back
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.li>
  );
}