"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

import { staggerContainer } from "@/lib/animations";
import SpeakerRow from "@/components/speakerRow";
import axios from "axios";
import { dayLabel, getDay } from "@/lib/utils";
import { Speaker } from "@/types";

export default function Speakers() {
  const [speakers, setSpeakers] = useState<Speaker[]>([]);
  const [loading, setLoading] = useState(true);
  const [day, setDay] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const loadSpeakers = async () => {
    try {
      const response = await axios.get<{ status: string; data: Speaker[] }>(
        "/api/speakers",
      );
      console.log("Speakers response:", response.data);
      const speakers = response.data.data;

      setSpeakers(speakers);

      const first = speakers
        .map((s) => getDay(s.activities[0]?.startDate))
        .sort()[0];
      if (first) setDay(first);
    } catch (err) {
      console.error("Error fetching activities:", err);
    } finally {
      setLoading(false);
    }
  };

  const days = [
    ...new Set(speakers.map((s) => getDay(s.activities[0]?.startDate))),
  ].sort();
  const dayIndex = days.indexOf(day);
  const hasPrev = dayIndex > 0;
  const hasNext = dayIndex !== -1 && dayIndex < days.length - 1;

  const visibleSpeakers = speakers.filter(
    (s) => getDay(s.activities[0]?.startDate) === day,
  );

  useEffect(() => {
    loadSpeakers();
  }, []);

  return (
    <main className="relative overflow-hidden bg-[#06151D]">
      {/* Background glow, same language as the home hero */}
      <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />
      <div className="pointer-events-none absolute top-0 left-0 size-80 -translate-x-1/3 -translate-y-1/3 animate-glow rounded-full bg-[#00a8e8]/25 blur-[100px] md:size-112" />

      <section className="relative z-10 mx-auto w-full max-w-400 px-2 pt-32 pb-16 sm:px-10 md:pb-24 lg:px-16">
        <h1 className="sr-only">Speakers</h1>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20">
          {/* ------------------------------ LEFT ------------------------------ */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p className="font-space-grotesk text-lg text-[#00a8e8] md:text-xl">
              Happening on
            </p>

            <div className="mt-2 flex items-center justify-between gap-6 lg:justify-start lg:gap-16">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p
                  key={day.toString()}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="font-space-grotesk text-6xl font-medium text-white md:text-7xl"
                  aria-live="polite"
                >
                  {day && dayLabel(day)}
                </motion.p>
              </AnimatePresence>

              <div className="flex items-center gap-2 text-gray-300">
                <button
                  type="button"
                  onClick={() => hasPrev && setDay(days[dayIndex - 1])}
                  disabled={!hasPrev}
                  aria-label="Previous day"
                  className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00a8e8] disabled:pointer-events-none disabled:opacity-30"
                >
                  <FaChevronLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => hasNext && setDay(days[dayIndex + 1])}
                  disabled={!hasNext}
                  aria-label="Next day"
                  className="flex size-10 items-center justify-center rounded-full transition-colors hover:bg-white/5 hover:text-white focus-visible:outline-2 focus-visible:outline-[#00a8e8] disabled:pointer-events-none disabled:opacity-30"
                >
                  <FaChevronRight size={14} />
                </button>
              </div>
            </div>

            <div className="mt-10 max-w-sm space-y-4 font-manrope text-sm leading-relaxed text-gray-300">
              <p>
                Over these days you can talk to recognised speakers from
                national and international companies.
              </p>
              <p>Get to know them better here.</p>
            </div>
          </div>

          <motion.ul
            key={day} // faz re-animar o stagger ao mudar de dia
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="border-t border-gray-800/60"
          >
            {visibleSpeakers.map((speaker) => (
              <SpeakerRow
                key={speaker.name}
                speaker={speaker}
                isOpen={openId === speaker.name}
                onToggle={() =>
                  setOpenId((prev) =>
                    prev === speaker.name ? null : speaker.name,
                  )
                }
              />
            ))}
          </motion.ul>
        </div>
      </section>
    </main>
  );
}
