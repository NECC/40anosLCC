"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRightFromBracket,
  FaAward,
  FaCalendarCheck,
  FaLaptopCode,
  FaMoon,
} from "react-icons/fa6";
import { BadgeModal } from "@/components/badge-modal";
import { CredentialCard } from "@/components/credential-card";
import Footer from "@/components/footer";
import { navLinks } from "@/components/layout-content";
import { parseProgress, ProgressRow } from "@/components/progress-row";
import { authClient } from "@/lib/auth/auth-client";

interface ProfileData {
  qrToken: string;
  points: number;
  role: "ADMIN" | "STAFF" | "COMPANY" | "USER";
  rank: number;
  stats: {
    sessions: string;
    workshops: string;
    nightActivities: string;
    badgesCount: number;
  };
}

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [badgesOpen, setBadgesOpen] = useState(false);

  useEffect(() => {
    if (!session?.user?.id) return;
    let cancelled = false;

    fetch("/api/profile")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load profile");
        return res.json();
      })
      .then((data: ProfileData) => {
        if (!cancelled) {
          setProfile(data);
          setIsLoadingProfile(false);
        }
      })
      .catch((err) => {
        console.error(err);
        if (!cancelled) {
          setLoadError(true);
          setIsLoadingProfile(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [session?.user?.id]);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push(navLinks.Home);
  };

  const loading = isPending || isLoadingProfile;
  const isStaffLike = profile?.role && profile.role !== "USER";
  const points = profile?.points ?? 0;

  const programParts = [
    profile?.stats?.sessions,
    profile?.stats?.workshops,
    profile?.stats?.nightActivities,
  ].map(parseProgress);
  const programDone = programParts.reduce((sum, p) => sum + p.done, 0);
  const programTotal = programParts.reduce((sum, p) => sum + p.total, 0);
  const programPct =
    programTotal > 0
      ? Math.min(100, Math.round((programDone / programTotal) * 100))
      : 0;

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden bg-[#051118] font-manrope text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-48 right-[-12%] h-[560px] w-[560px] rounded-full bg-[#00B4F0]/10 blur-[140px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-6 py-8 lg:px-10">
        {/* Barra superior */}
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={navLinks.Home}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#00B4F0]/50 hover:bg-[#00B4F0]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
          >
            <FaArrowLeft className="text-xs text-[#00B4F0]" />
            <span>Back to home</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {isStaffLike && (
              <Link
                href="/backoffice"
                className="inline-flex items-center rounded-full bg-[#00B4F0] px-5 py-2.5 text-sm font-semibold text-[#051118] transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
              >
                {profile?.role === "COMPANY"
                  ? "Open company scanner"
                  : "Open scanner"}
              </Link>
            )}

            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
            >
              <FaArrowRightFromBracket className="text-xs" />
              <span>Sign out</span>
            </button>
          </div>
        </header>

        {loading ? (
          <div className="flex h-[60vh] items-center justify-center">
            <p className="text-sm text-[#8BA3B5]" role="status">
              Loading your profile…
            </p>
          </div>
        ) : loadError ? (
          <div className="flex h-[60vh] flex-col items-center justify-center gap-5 text-center">
            <h1 className="font-space-grotesk text-3xl font-semibold tracking-tight">
              We couldn’t load your profile.
            </h1>
            <p className="max-w-md text-[#8BA3B5]">
              Check your connection and try again. If it keeps happening, talk
              to the organization.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-full bg-[#00B4F0] px-6 py-3 text-sm font-semibold text-[#051118] transition hover:bg-white"
            >
              Try again
            </button>
          </div>
        ) : (
          <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-16 lg:gap-y-12">
            {/* 1. IDENTIDADE E PONTUAÇÃO */}
            <div className="flex items-center gap-5 sm:gap-8 lg:col-span-7 lg:col-start-1 lg:row-start-1">
              <p
                className="shrink-0 font-space-grotesk text-[5.5rem] leading-none font-extrabold tracking-tighter text-transparent select-none sm:text-[9rem]"
                style={{ WebkitTextStroke: "3px #00B4F0" }}
              >
                <span className="sr-only">Global rank </span>
                <span aria-hidden>#</span>
                <span className="ml-2 sm:ml-4">{profile?.rank ?? "--"}</span>
              </p>

              <div className="min-w-0 flex-1">
                <h1 className="truncate text-lg font-medium text-[#8BA3B5]">
                  {session?.user.name || "Participant"}
                </h1>
                <p className="mt-1 font-space-grotesk text-4xl leading-none font-bold tracking-tight tabular-nums sm:text-6xl">
                  {points}{" "}
                  <span className="text-[#00B4F0]">
                    {points === 1 ? "point" : "points"}
                  </span>
                </p>

                <div
                  className="mt-5 h-1.5 w-full overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label="Program progress"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={programPct}
                >
                  <div
                    className="h-full rounded-full bg-[#00B4F0] transition-[width] duration-700"
                    style={{ width: `${Math.max(programPct, 3)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* 2. CREDENCIAL DIGITAL */}
            <div className="lg:sticky lg:top-8 lg:col-span-5 lg:col-start-8 lg:row-span-2 lg:row-start-1">
              <CredentialCard qrToken={profile?.qrToken} />
            </div>

            {/* 3. PROGRAMA E BADGES */}
            <section
              className="lg:col-span-7 lg:col-start-1 lg:row-start-2"
              aria-labelledby="program-heading"
            >
              <h2 id="program-heading" className="sr-only">
                Program progress
              </h2>
              <ul className="divide-y divide-white/10">
                <ProgressRow
                  icon={FaCalendarCheck}
                  title="Talks"
                  description="Sessions attended"
                  value={profile?.stats?.sessions}
                />
                <ProgressRow
                  icon={FaLaptopCode}
                  title="Workshops"
                  description="Hands-on sessions completed"
                  value={profile?.stats?.workshops}
                />
                <ProgressRow
                  icon={FaMoon}
                  title="Night activities"
                  description="Evening events joined"
                  value={profile?.stats?.nightActivities}
                />
              </ul>

              <button
                type="button"
                onClick={() => setBadgesOpen(true)}
                aria-haspopup="dialog"
                className="mt-8 flex w-full items-center justify-between gap-6 rounded-2xl border border-[#00B4F0]/25 bg-[#00B4F0]/[0.06] px-6 py-5 text-left transition hover:bg-[#00B4F0]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#00B4F0] text-[#051118]">
                    <FaAward className="text-sm" />
                  </span>
                  <div>
                    <h3 className="font-space-grotesk text-lg font-semibold tracking-tight">
                      Badges
                    </h3>
                    <p className="text-sm text-[#8BA3B5]">
                      Open your booklet
                    </p>
                  </div>
                </div>
                <p className="font-space-grotesk text-3xl font-semibold tracking-tight tabular-nums">
                  {String(profile?.stats?.badgesCount ?? 0).padStart(2, "0")}
                </p>
              </button>
            </section>
          </div>
        )}
      </div>

      {badgesOpen && <BadgeModal onClose={() => setBadgesOpen(false)} />}
      <Footer />
    </main>
  );
}