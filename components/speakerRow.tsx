"use client";

import { AnimatePresence, motion } from "framer-motion";
import { TfiArrowCircleDown } from "react-icons/tfi";
import { staggerItem } from "@/lib/animations";
import { Speaker } from "@/types";
import SocialLinks from "@/components/socialLinks";
import { getTime } from "@/lib/utils";

interface SpeakerRowProps {
  speaker: Speaker;
  isOpen: boolean;
  onToggle: () => void;
}

const HARDCODED = {
  role: "Software Engineer",
  company: "Company Name",
  socials: {
    linkedin: "https://linkedin.com",
    twitter: "https://x.com",
  },
};

export default function SpeakerRow({
  speaker,
  isOpen,
  onToggle,
}: SpeakerRowProps) {
  return (
    <motion.li
      variants={staggerItem}
      className="flex gap-4 border-b border-gray-800/60 py-5 sm:gap-6"
    >
      <div className="flex gap-2 mt-3">
        <img
          key={`${speaker.name}-${speaker.photo}`}
          src={speaker.photo}
          alt={speaker.name}
          className="mt-2 h-18 w-18 object-cover ring-2 ring-[#00a8e8]"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 font-manrope">
            <h2 className="text-base font-semibold text-white md:text-lg">
              {speaker.name}
            </h2>
            <p className="mt-1 text-sm text-gray-300">{HARDCODED.role}</p>
            <p className="text-sm text-gray-300">{HARDCODED.company}</p>
          </div>

          <SocialLinks socials={HARDCODED.socials} name={speaker.name} />
        </div>

        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.p
              id={speaker.name}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="overflow-hidden font-manrope text-sm leading-relaxed text-gray-200"
            >
              <span className="block pt-4">{speaker.bio}</span>
            </motion.p>
          )}
        </AnimatePresence>

        <div className="mt-auto flex items-end justify-between gap-4 pt-4">
          <p className="font-manrope text-sm text-gray-400">
            {speaker.activities[0].title}
            <span className="ml-1 font-semibold whitespace-nowrap text-[#00a8e8]">
              {getTime(speaker.activities[0].startDate)}
            </span>
          </p>

          <button
            type="button"
            onClick={onToggle}
            aria-expanded={isOpen}
            aria-controls={speaker.name}
            aria-label={isOpen ? "Esconder biografia" : "Ver biografia"}
            className={`shrink-0 text-2xl transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00a8e8] ${
              isOpen ? "text-[#00a8e8]" : "text-white hover:text-[#00a8e8]"
            }`}
          >
            <TfiArrowCircleDown
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>
        </div>
      </div>
    </motion.li>
  );
}
