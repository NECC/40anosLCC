"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  FaChevronLeft,
  FaChevronRight,
  FaLinkedinIn,
  FaUser,
} from "react-icons/fa6";
import { GoArrowUpRight } from "react-icons/go";

import { staggerContainer } from "@/lib/animations";
import axios from "axios";
import { dayLabel, getDay } from "@/lib/utils";
import { Speaker } from "@/types";

/**
 * Campos opcionais usados pelo cartão.
 * Ajusta os nomes (image, role, company, linkedin, title) aos do teu tipo `Speaker`.
 */
type SpeakerCardData = Speaker & {
  image?: string | null;
  role?: string | null;
  company?: string | null;
  linkedin?: string | null;
};

const formatTime = (date?: string | Date) => {
  if (!date) return null;
  const d = new Date(date);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleTimeString("pt-PT", { hour: "2-digit", minute: "2-digit" });
};

const firstStart = (s: Speaker) => s.activities[0]?.startDate;

export default function Speakers() {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState("");

  const loadSpeakers = async () => {
    try {
      const response = await axios.get<{ status: string; data: Speaker[] }>(
        "/api/speakers",
      );
      const speakers = response.data.data;
      setSpeakers(speakers);

      const first = speakers.map((s) => getDay(firstStart(s))).sort()[0];
      if (first) setDay(first);
    } catch (err) {
      console.error("Error fetching speakers:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSpeakers();
  }, []);

  const days = [...new Set(speakers.map((s) => getDay(firstStart(s))))].sort();
  const dayIndex = days.indexOf(day);
  const hasPrev = dayIndex > 0;
  const hasNext = dayIndex !== -1 && dayIndex < days.length - 1;

  // Speakers do dia, ordenados por hora de início
  const visibleSpeakers = speakers
    .filter((s) => getDay(firstStart(s)) === day)
    .sort(
      (a, b) =>
        new Date(firstStart(a) ?? 0).getTime() -
        new Date(firstStart(b) ?? 0).getTime(),
    );

  const arrowBtn =
    "flex size-8 items-center justify-center rounded-md border border-gray-700/70 text-gray-300 transition-colors hover:border-[#00a8e8] hover:text-white focus-visible:outline-2 focus-visible:outline-[#00a8e8] disabled:pointer-events-none disabled:opacity-30";

  const heroDay = (day: string) => {
    const d = new Date(`${day}T00:00:00`); 
    return {
      weekday: d.toLocaleDateString("en-US", { weekday: "long" }), 
      monthDay: d.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
      }), 
    };
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#0a2a3b] via-[#06151D] to-[#030b10]">
      {/* Background glow, same language as the home hero */}
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />
      {/*<div className="pointer-events-none absolute top-0 left-0 size-80 -translate-x-1/3 -translate-y-1/3 animate-glow rounded-full bg-[#00a8e8]/25 blur-[100px] md:size-112" />
*/}
      <h1 className="sr-only">Speakers</h1>

      {/* ------------------------------ HERO ------------------------------ */}
      <section className="relative pt-20">
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-10 md:flex-row md:items-center md:gap-12">
          <div className="shrink-0">
            <p className="font-space-grotesk text-base text-[#00a8e8]">
              Happening on
            </p>
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={day}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="mt-1 font-space-grotesk text-5xl leading-[1.05] font-medium text-white md:text-6xl"
                aria-live="polite"
              >
                {day && (
                  <>
                    <span className="block">{heroDay(day).weekday}</span>
                    <span className="block">{heroDay(day).monthDay}</span>
                  </>
                )}
              </motion.p>
            </AnimatePresence>
          </div>

          <div className="hidden h-28 w-px bg-gray-700/70 md:block" />

          <div className="max-w-sm space-y-3 font-manrope text-sm leading-relaxed text-gray-300">
            <p>
              Over these days you can talk to recognised speakers from national
              and international companies.
            </p>
            <p>Get to know them better here.</p>
          </div>
        </div>
      </section>

      {/* ---------------------------- SPEAKERS ---------------------------- */}
      <section className="relative z-10 mx-auto w-full max-w-6xl px-4 pt-12 pb-20 sm:px-10">
        <div className="mb-8 flex items-center gap-6">
          <span className="h-1 w-7 rounded-full bg-[#00a8e8]" />
          <h2 className="font-space-grotesk text-2xl font-medium text-white">
            Speakers
          </h2>
          <span className="h-px flex-1 bg-gray-800" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => hasPrev && setDay(days[dayIndex - 1])}
              disabled={!hasPrev}
              aria-label="Previous day"
              className={arrowBtn}
            >
              <FaChevronLeft size={10} />
            </button>
            <button
              type="button"
              onClick={() => hasNext && setDay(days[dayIndex + 1])}
              disabled={!hasNext}
              aria-label="Next day"
              className={arrowBtn}
            >
              <FaChevronRight size={10} />
            </button>
          </div>
        </div>

        {loading ? (
          <ul className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <li
                key={i}
                className="h-[220px] sm:h-[290px] animate-pulse rounded-md border border-gray-800 bg-white/[0.02]"
              />
            ))}
          </ul>
        ) : (
          <motion.ul
            key={day} // re-anima o stagger ao mudar de dia
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4"
          >
            {visibleSpeakers.map((speaker) => (
              <SpeakerCard
                key={speaker.name}
                speaker={speaker as SpeakerCardData}
              />
            ))}
          </motion.ul>
        )}
      </section>
    </main>
  );
}

/* ------------------------------------------------------------------ */

const cardVariants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
} as const;

function SpeakerCard({ speaker }: { speaker: SpeakerCardData }) {
  const activity = speaker.activities[0] as
    | { startDate?: string; title?: string; name?: string }
    | undefined;
  const talk = activity?.title ?? activity?.name;

  return (
    <motion.li
      variants={cardVariants}
      className="group flex flex-col rounded-md border border-[#00a8e8]/25 bg-[#081c27] p-1.5 transition-colors hover:border-[#00a8e8]/60"
    >
      {/* Foto */}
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
            aria-label={`LinkedIn de ${speaker.name}`}
            className="absolute top-2 right-2 flex size-5 items-center justify-center rounded-sm bg-gray-800/80 text-gray-200 transition-colors hover:bg-[#0a66c2] hover:text-white"
          >
            <FaLinkedinIn size={10} />
          </a>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-1 flex-col px-1.5 pt-2 pb-1.5 sm:px-3 sm:pt-3 sm:pb-2">
        {speaker.role && (
          <p className="truncate font-manrope text-[9px] font-bold tracking-wider sm:text-[10px] text-[#00a8e8] uppercase">
            {speaker.role}
          </p>
        )}

        <div className="mt-1 flex items-start justify-between gap-2">
          <p className="truncate font-manrope text-sm font-medium text-white sm:text-base">
            {speaker.name}
          </p>
          <GoArrowUpRight
            aria-hidden
            className="mt-0.5 shrink-0 text-[#00a8e8] sm:mt-1"
            size={12}
          />
        </div>

        {speaker.company && (
          <p className="truncate font-manrope text-[11px] text-gray-400 sm:text-xs">
            {speaker.company}
          </p>
        )}

        <div className="mt-2 min-h-8 border-t border-gray-800 pt-2 font-manrope text-[11px] leading-snug text-gray-300 sm:mt-3 sm:min-h-9 sm:pt-3 sm:text-xs">
          {talk}
        </div>
      </div>
    </motion.li>
  );
}
