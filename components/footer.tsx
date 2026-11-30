import Image from "next/image";
import Link from "next/link";
import { navLinks } from "./layout-content";

const FOOTER_COLUMNS = [
  {
    title: "Event",
    links: [
      { label: "General info", href: "" },
      { label: "Attendee guide", href: "" },
      { label: "Schedule", href: "/#history" },
    ],
  },
  {
    title: "Legal & Support",
    links: [
      { label: "Regulations", href: "" },
      { label: "Privacy policy", href: "" },
      { label: "Report an issue", href: "" },
    ],
  },
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/necc.uminho/" },
      { label: "GitHub", href: "https://github.com/NECC" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#06151D] px-3 py-3 font-manrope sm:px-8 sm:py-5 lg:px-12">
      <div className="relative mx-auto w-full max-w-400 overflow-hidden rounded-2xl border border-white/10 bg-[#0A1F2B] px-5 py-5 sm:px-8 sm:py-7 lg:px-10 lg:py-7">
        {/* Ilustração dos edifícios em fundo */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <Image
            src="/campus-footer.png"
            alt=""
            fill
            sizes="(max-width: 1600px) 100vw, 1600px"
            className="object-cover object-bottom opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A1F2B]/90 via-[#0A1F2B]/70 to-[#0A1F2B]/80" />
        </div>

        {/* Conteúdo acima do fundo */}
        <div className="relative z-10">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start lg:gap-6">
            {/* Coluna esquerda: Título "40 Anos LCC" e morada */}
            <div className="lg:col-span-5">
              <Link
                href={navLinks.Home}
                className="inline-block font-space-grotesk text-base font-bold tracking-tight text-white transition-colors hover:text-[#00B4F0]"
              >
                40 Anos LCC
              </Link>

              <p className="mt-2 text-xs text-[#8BA3B5]">
                Campus de Gualtar • 4710-057 Braga, Portugal
              </p>
            </div>

            {/* Colunas de links */}
            <div className="grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-6 lg:col-span-7">
              {FOOTER_COLUMNS.map((column) => (
                <div key={column.title}>
                  <h3 className="text-[11px] font-semibold tracking-wider text-[#00B4F0] uppercase sm:text-xs">
                    {column.title}
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-xs text-gray-200">
                    {column.links.map((link) => {
                      const isExternal = link.href.startsWith("http");
                      return (
                        <li key={link.label}>
                          <Link
                            href={link.href}
                            target={isExternal ? "_blank" : undefined}
                            rel={isExternal ? "noopener noreferrer" : undefined}
                            className="block py-0.5 leading-snug transition-colors hover:text-[#00B4F0]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Rodapé inferior: Copyright à esquerda + Logo no canto inferior direito */}
          <div className="mt-4 flex items-end justify-between gap-4 border-t border-white/10 pt-3 lg:mt-5 lg:border-none lg:pt-0">
            <p className="text-[11px] font-medium text-[#00B4F0]">
              © 2027 NECC — Universidade do Minho
            </p>

            <Link href={navLinks.Home} aria-label="40 Years of LCC Home">
              <Image
                src="/40.svg"
                alt="40 Years of LCC"
                width={40}
                height={40}
                className="h-auto w-8 opacity-95 transition-opacity hover:opacity-100 sm:w-9"
              />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}