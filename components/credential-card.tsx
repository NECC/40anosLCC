"use client";

import Image from "next/image";
import QRCode from "qrcode";
import { useEffect, useState } from "react";
import { FaIdBadge } from "react-icons/fa6";

interface CredentialCardProps {
  qrToken?: string;
}

export function CredentialCard({ qrToken }: CredentialCardProps) {
  const [qrCode, setQrCode] = useState("");

  useEffect(() => {
    if (!qrToken) return;
    let cancelled = false;

    QRCode.toDataURL(qrToken, {
      width: 420,
      margin: 2,
      errorCorrectionLevel: "H",
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    })
      .then((url) => {
        if (!cancelled) setQrCode(url);
      })
      .catch(console.error);

    return () => {
      cancelled = true;
    };
  }, [qrToken]);

  return (
    <section
      aria-labelledby="credential-heading"
      className="rounded-3xl border border-white/10 bg-gradient-to-b from-[#0A2230] to-[#081A24] p-5 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <h2
          id="credential-heading"
          className="flex items-center gap-2.5 font-space-grotesk text-2xl font-semibold tracking-tight text-white"
        >
          <FaIdBadge className="text-lg text-[#00B4F0]" />
          Digital credential
        </h2>
      </div>

      <div className="mt-6 flex flex-col items-center rounded-2xl bg-[#051118] p-4 sm:mt-7 sm:p-6">
        {qrCode ? (
          <>
            {/* Versão Mobile: Maior e a preto e branco */}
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

            {/* Versão Desktop: Tamanho original (250px) a preto e branco */}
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
            <span className="font-manrope text-sm text-[#8BA3B5]">
              Generating QR code…
            </span>
          </div>
        )}
      </div>
    </section>
  );
}