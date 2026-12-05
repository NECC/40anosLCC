"use client";

import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaArrowRightFromBracket,
  FaAward,
  FaIdBadge,
} from "react-icons/fa6";
import { navLinks } from "@/components/layout-content";
import { authClient, useSession } from "@/lib/auth/auth-client";
import type { UserProfile } from "@/types";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const userId = session?.user.id;

  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [qrCode, setQrCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  // Carregar badges e pontos
  useEffect(() => {
    const loadProfileData = async () => {
      try {
        const response = await axios.get<{ status: string; data: UserProfile }>(
          "/api/profile",
        );
        setProfile(response.data.data);
      } catch (err) {
        console.error("Error fetching profile:", err);
        setLoadError(true);
      } finally {
        setLoading(false);
      }
    };

    loadProfileData();
  }, []);

  // Gerar QR code a partir do id da sessão
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    QRCode.toDataURL(userId, {
      width: 420,
      margin: 2,
      errorCorrectionLevel: "H",
      color: { dark: "#000000", light: "#FFFFFF" },
    })
      .then((url) => {
        if (!cancelled) setQrCode(url);
      })
      .catch(console.error);

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const handleSignOut = async () => {
    await authClient.signOut();
    router.push(navLinks.Home);
  };

  const badges = profile?.myBadges ?? [];
  const completed = badges.filter((b) => b.status === "COMPLETE").length;
  const points = profile?.myPoints ?? 0;
  const programPct =
    badges.length > 0 ? Math.round((completed / badges.length) * 100) : 0;

  return (
    <main className="min-h-screen bg-[#06151D]">
      <div className="mx-auto max-w-400 px-4 py-10 font-manrope text-white sm:px-10 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href={navLinks.Home}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-[#00B4F0]/50 hover:bg-[#00B4F0]/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
          >
            <FaArrowLeft className="text-xs text-[#00B4F0]" />
            <span>Back to home</span>
          </Link>

          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-white transition hover:border-red-400/50 hover:bg-red-500/10 hover:text-red-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B4F0]"
          >
            <FaArrowRightFromBracket className="text-xs" />
            <span>Sign out</span>
          </button>
        </header>

        {isPending || loading ? (
          <div className="flex h-[60vh] items-center justify-center">
            <p className="text-sm text-[#8BA3B5]" role="status">
              Loading your profile…
            </p>
          </div>
        ) : (
          <div className="mx-auto mt-14 flex max-w-3xl flex-col gap-14">
            <section className="mx-auto w-full max-w-md rounded-3xl border border-white/10 bg-gradient-to-b from-[#0A2230] to-[#081A24] p-5 sm:p-7">
              <div className="mt-6 flex flex-col items-center rounded-2xl bg-[#051118] p-4 sm:mt-7 sm:p-6">
                {qrCode ? (
                  <>
                    {/* Mobile: maior */}
                    <div className="w-full max-w-[320px] overflow-hidden rounded-2xl bg-white p-3 lg:hidden">
                      <Image
                        src={qrCode}
                        alt="Participant QR code"
                        width={320}
                        height={320}
                        unoptimized
                        className="h-auto w-full"
                      />
                    </div>

                    {/* Desktop: com cantos decorativos */}
                    <div className="relative hidden p-4 lg:block">
                      <span className="absolute top-0 left-0 h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-[#00B4F0]" />
                      <span className="absolute top-0 right-0 h-5 w-5 rounded-tr-md border-t-2 border-r-2 border-[#00B4F0]" />
                      <span className="absolute bottom-0 left-0 h-5 w-5 rounded-bl-md border-b-2 border-l-2 border-[#00B4F0]" />
                      <span className="absolute right-0 bottom-0 h-5 w-5 rounded-br-md border-r-2 border-b-2 border-[#00B4F0]" />

                      <div className="overflow-hidden rounded-xl bg-white p-3">
                        <Image
                          src={qrCode}
                          alt="Participant QR code"
                          width={250}
                          height={250}
                          unoptimized
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex aspect-square w-full max-w-[320px] items-center justify-center lg:h-[282px] lg:w-[282px]">
                    <span className="text-sm text-[#8BA3B5]">
                      Generating QR code…
                    </span>
                  </div>
                )}
              </div>
            </section>

            {/* 2. IDENTIDADE E PONTUAÇÃO */}
            <section>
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
                aria-label="Badges progress"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={programPct}
              >
                <div
                  className="h-full rounded-full bg-[#00B4F0] transition-[width] duration-700"
                  style={{ width: `${Math.max(programPct, 3)}%` }}
                />
              </div>
            </section>

            {/* 3. BADGES */}
            <section aria-labelledby="badges-heading">
              <div className="flex items-center justify-between gap-4">
                <h2
                  id="badges-heading"
                  className="flex items-center gap-3 font-space-grotesk text-2xl font-semibold tracking-tight"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#00B4F0] text-[#051118]">
                    <FaAward className="text-sm" />
                  </span>
                  Badges
                </h2>
                <p className="font-space-grotesk text-xl font-semibold tabular-nums text-[#8BA3B5]">
                  {completed}/{badges.length}
                </p>
              </div>

              {badges.length === 0 ? (
                <p className="mt-6 text-sm text-[#8BA3B5]">
                  There are no badges available yet.
                </p>
              ) : (
                <ul className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {badges.map((badge) => {
                    const done = badge.status === "COMPLETE";
                    return (
                      <li
                        key={badge.name}
                        className={`flex flex-col items-center gap-3 rounded-2xl border p-5 text-center transition ${
                          done
                            ? "border-[#00B4F0]/40 bg-[#00B4F0]/[0.08]"
                            : "border-white/10 bg-white/[0.03] opacity-50"
                        }`}
                      >
                        {badge.image ? (
                          // biome-ignore lint/performance/noImgElement: sem config de domínios do next/image
                          <img
                            src={badge.image}
                            alt=""
                            className={`h-20 w-20 object-contain ${
                              done ? "" : "grayscale"
                            }`}
                          />
                        ) : (
                          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-white/10">
                            <FaAward className="text-2xl text-[#8BA3B5]" />
                          </span>
                        )}

                        <div>
                          <h3 className="font-space-grotesk text-base font-semibold">
                            {badge.name}
                          </h3>
                          <p className="mt-1 text-xs text-[#8BA3B5]">
                            {badge.description}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            done
                              ? "bg-[#00B4F0] text-[#051118]"
                              : "bg-white/10 text-[#8BA3B5]"
                          }`}
                        >
                          {done ? "Earned" : "Locked"}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>
        )}
      </div>
    </main>
  );
}
