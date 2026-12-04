import Link from "next/link";
import { navLinks } from "./layout-content";

const FOOTER_COLUMNS = [
  {
    title: "Social",
    links: [
      { label: "Instagram", href: "https://www.instagram.com/necc.uminho/" },
      { label: "GitHub", href: "https://github.com/NECC" },
    ],
  },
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
];

export default function Footer() {
  return (
    <footer className="bg-[#0A1F2B] font-manrope">
      <div className="mx-auto max-w-400 px-4 py-10 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Link
              href={navLinks.Home}
              className="font-space-grotesk text-base font-bold tracking-tight text-white transition-colors hover:text-[#00B4F0]"
            >
              40 Anos LCC
            </Link>

            <p className="mt-2 text-xs text-[#8BA3B5]">
              Campus de Gualtar • 4710-057 Braga, Portugal
            </p>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 lg:gap-16  ">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.title}>
                <h3 className="text-xs font-semibold tracking-wider text-[#00B4F0] uppercase">
                  {column.title}
                </h3>

                <ul className="mt-3 space-y-2 text-xs text-gray-200">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        target={
                          link.href.startsWith("http") ? "_blank" : undefined
                        }
                        rel={
                          link.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="transition-colors hover:text-[#00B4F0]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-8">
          <p className="text-[11px] font-medium text-[#00B4F0]">
            © 2027 NECC — Universidade do Minho
          </p>
        </div>
      </div>
    </footer>
  );
}
