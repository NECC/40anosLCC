"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";
import axios from "axios";

import { staggerContainer } from "@/lib/animations";
import { getDay } from "@/lib/utils";
import { Speaker } from "@/types";
import GridNetwork from "@/components/grid-network";
import SpeakerCard, { type SpeakerCardData } from "@/components/speakerCard";

const firstStart = (s: Speaker) => s.activities[0]?.startDate;

const heroDay = (day: string) => {
  const d = new Date(`${day}T00:00:00`);
  return {
    weekday: d.toLocaleDateString("en-US", { weekday: "long" }),
    monthDay: d.toLocaleDateString("en-US", { month: "long", day: "numeric" }),
  };
};

const arrowBtn =
  "flex size-8 items-center justify-center rounded-md border border-gray-700/70 text-gray-300 transition-colors hover:border-[#00a8e8] hover:text-white focus-visible:outline-2 focus-visible:outline-[#00a8e8] disabled:pointer-events-none disabled:opacity-30";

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

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#0a2a3b] via-[#06151D] to-[#030b10]">
      {/* Fundo: grelha + animação de reticulados */}
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />
      {/*<div className="pointer-events-none absolute top-0 left-0 size-80 -translate-x-1/3 -translate-y-1/3 animate-glow rounded-full bg-[#00a8e8]/25 blur-[100px] md:size-112" />*/}
      <GridNetwork className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />

      <h1 className="sr-only">Speakers</h1>

      {/* ------------------------------ HERO ------------------------------ */}
      <section className="relative pt-20">
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-10">
          <div>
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

          <div className="max-w-md space-y-3 font-manrope text-sm leading-relaxed text-gray-300">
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
                className="h-[220px] animate-pulse rounded-md border-2 border-gray-800 bg-white/[0.02] sm:h-[290px]"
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