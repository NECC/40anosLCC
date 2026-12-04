// "use client";

// import { motion } from "framer-motion";
// import Link from "next/link";
// import { FaLongArrowAltRight } from "react-icons/fa";
// import { FaArrowRight } from "react-icons/fa6";

// import { navLinks } from "@/components/layout-content";
// import { animateAllAtOnce } from "@/lib/animations";
// import GridNetwork from "@/components/grid-network";

// const careers = [
//   "Software Engineering & Full-Stack Development",
//   "Research & Development (R&D) in Computing",
//   "Systems Architecture & Data Engineering",
//   "Tech Consulting & Cybersecurity",
// ];

// const stats = [
//   { value: "3 Years", label: "Duration (6 Semesters)" },
//   { value: "180", label: "ECTS Credits" },
//   { value: "Braga", label: "Gualtar Campus" },
//   { value: "100%", label: "Employability" },
// ];

// const pillars = [
//   {
//     title: "Algorithms & Theory",
//     text: "A deep understanding of mathematical foundations, computational complexity, advanced algorithms, and high-performance data structures.",
//   },
//   {
//     title: "Systems & Architecture",
//     text: "Analysis and development of operating systems, communication networks, software engineering, and modern computer architectures.",
//   },
//   {
//     title: "Artificial Intelligence & Data",
//     text: "Exploration of machine learning, data analysis, computer graphics, and innovation-driven intelligent systems.",
//   },
// ];

// export default function About() {
//   return (
//     <main className="relative min-h-screen overflow-hidden bg-linear-to-b from-[#0a2a3b] via-[#06151D] to-[#030b10]">
//       {/* Fundo: grelha + animação de reticulados */}
//       <div className="bg-grid pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />
//       <GridNetwork className="pointer-events-none absolute inset-x-0 top-0 h-[60vh] mask-[linear-gradient(to_bottom,black_30%,transparent_100%)]" />

//       {/* 1. HERO SECTION: ABOUT THE COURSE */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 transform-gpu pt-28 pb-12 md:pt-32 md:pb-16"
//       >
//         <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-4 py-10 text-center sm:px-10">
//           <div>
//             <p className="font-space-grotesk text-base text-[#00a8e8]">
//               About the course
//             </p>
//             <h1 className="mt-1 max-w-3xl font-space-grotesk text-5xl leading-[1.05] font-medium text-white md:text-6xl">
//               Bachelor&apos;s Degree in Computer Science
//             </h1>
//           </div>

//           <p className="max-w-2xl font-manrope text-base leading-relaxed text-gray-300 md:text-lg">
//             The Bachelor&apos;s Degree in Computer Science at the University of
//             Minho prepares top-tier professionals capable of tackling the most
//             demanding technological challenges of the present and the future.
//           </p>
//         </div>
//       </motion.section>

//       {/* 2. STATS SECTION */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 mx-auto max-w-400 transform-gpu px-2 py-12 sm:px-10 md:py-16 lg:px-16"
//       >
//         <div className="grid grid-cols-2 gap-6 border-b border-gray-800/50 pb-12 md:grid-cols-4">
//           {stats.map((s) => (
//             <div key={s.label}>
//               <span className="mb-2 block font-space-grotesk text-3xl font-light text-[#00a8e8] md:text-5xl">
//                 {s.value}
//               </span>
//               <span className="font-mono text-xs tracking-[0.2em] text-gray-500 uppercase md:text-sm">
//                 {s.label}
//               </span>
//             </div>
//           ))}
//         </div>
//       </motion.section>

//       {/* 3. CORE PILLARS */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 mx-auto max-w-400 transform-gpu px-2 py-12 sm:px-10 md:py-16 lg:px-16"
//       >
//         <h2 className="mb-10 font-space-grotesk text-lg font-bold tracking-[0.2em] text-[#00a8e8] uppercase">
//           Core Pillars
//         </h2>

//         <div className="grid grid-cols-1 border-y border-gray-800/50 md:grid-cols-3">
//           {pillars.map((p, i) => (
//             <div
//               key={p.title}
//               className={`group p-8 md:p-10 ${
//                 i < pillars.length - 1
//                   ? "border-b border-gray-800/50 md:border-r md:border-b-0"
//                   : ""
//               }`}
//             >
//               <h3 className="mb-4 font-space-grotesk text-2xl font-medium text-white transition-colors group-hover:text-[#00a8e8]">
//                 {p.title}
//               </h3>
//               <p className="font-manrope text-xs leading-relaxed text-gray-400 md:text-sm">
//                 {p.text}
//               </p>
//             </div>
//           ))}
//         </div>
//       </motion.section>

//       {/* 4. OBJECTIVES & CAREER */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 mx-auto max-w-400 transform-gpu px-2 py-12 sm:px-10 md:py-16 lg:px-16"
//       >
//         <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-2 md:gap-20">
//           <div>
//             <h2 className="mb-6 font-space-grotesk text-lg font-bold tracking-[0.2em] text-[#00a8e8] uppercase">
//               Course Objectives
//             </h2>
//             <p className="mb-6 font-manrope text-base leading-relaxed text-gray-300 md:text-xl">
//               The course aims to provide students with a solid foundational
//               education in Computer Science, combining rigorous theoretical
//               concepts with a strong hands-on laboratory component.
//             </p>
//             <p className="font-manrope text-xs leading-relaxed text-gray-400 md:text-sm">
//               Graduates are empowered to design, implement, and maintain complex
//               software systems with critical thinking and continuous
//               adaptability to new technologies.
//             </p>
//           </div>

//           <div>
//             <h2 className="mb-6 font-space-grotesk text-lg font-bold tracking-[0.2em] text-[#00a8e8] uppercase">
//               Career Opportunities
//             </h2>
//             <ul className="space-y-4 font-manrope text-xs text-gray-300 md:text-sm">
//               {careers.map((c) => (
//                 <li key={c} className="flex items-start gap-3">
//                   <FaLongArrowAltRight
//                     aria-hidden
//                     className="mt-1 shrink-0 text-[#00a8e8]"
//                   />
//                   <span>{c}</span>
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//       </motion.section>

//       {/* 5. OUR HISTORY */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 mx-auto max-w-400 transform-gpu px-2 py-16 sm:px-10 md:py-32 lg:px-16"
//       >

//         <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center">
//           <div className="mb-12 text-center md:mb-16">
//             <p className="mb-4 font-mono text-xs tracking-[0.2em] text-gray-500 uppercase">
//               Legacy
//             </p>
//             <h2 className="font-space-grotesk text-4xl font-medium tracking-tight text-white sm:text-5xl md:text-6xl">
//               How It All Began
//             </h2>
//           </div>

//           <div className="space-y-6 font-manrope text-base leading-relaxed text-gray-300 md:text-lg">
//             <p>
//               It all started in 1986. Created by Ordinance No. 420/85, the
//               degree was born under the designation Mathematics and Computer
//               Science, with an initial four-and-a-half-year curriculum. It was
//               the second information technology program at the University of
//               Minho and immediately established its identity: approaching
//               computing from its mathematical foundations, refusing to reduce it
//               to the fleeting domain of temporary tools.
//             </p>
//             <p>
//               The first graduates completed their path in 1990/91. Five years
//               later, the curriculum underwent its first major revision,
//               integrating the rapid advances redefining applied mathematics and
//               computing.
//             </p>
//             <p>
//               In 2006, with the transition to the Bologna model, the degree
//               became the Bachelor&apos;s Degree in Computer Science, structured
//               into three years. Duration and name changed, but the founding
//               principle remained intact.
//             </p>
//             <p>
//               More recently, in 2024, the degree once again renewed its
//               curriculum matrix, integrating frontier areas such as Artificial
//               Intelligence and Machine Learning in a structured way, ensuring
//               that traditional theoretical rigor continues to power
//               technological innovation.
//             </p>
//             <p>
//               Four decades and over two thousand graduates later, it is this
//               same DNA that continues to define us. Those who pass through here
//               don&apos;t just learn a language or a technology: they learn to
//               dissect and structure problems in a lasting way. That is why our
//               graduates adapt naturally to whatever comes next.
//             </p>
//           </div>
//         </div>
//       </motion.section>

//       {/* 6. CTA */}
//       <motion.section
//         {...animateAllAtOnce}
//         className="relative z-10 mx-auto max-w-400 transform-gpu px-2 pt-8 pb-24 sm:px-10 md:pb-32 lg:px-16"
//       >
//         <div className="relative overflow-hidden rounded-2xl border-2 border-[#00a8e8]/25 bg-linear-to-br from-[#0a2a3b] via-[#071c27] to-[#040f15] px-6 py-16 text-center md:px-16 md:py-24">
//           {/* Grelha + animação, com fade nas bordas */}
//           <div className="bg-grid pointer-events-none absolute inset-0 opacity-60 mask-[radial-gradient(ellipse_70%_70%_at_50%_50%,black_20%,transparent_100%)]" />
//           <GridNetwork
//             maxNodes={14}
//             className="pointer-events-none absolute inset-0 mask-[radial-gradient(ellipse_70%_70%_at_50%_50%,black_20%,transparent_100%)]"
//           />

//           <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
//             <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-[0.3em] text-[#00a8e8] uppercase">
//               <span className="h-px w-8 bg-[#00a8e8]/60" />
//               Join the celebrations
//               <span className="h-px w-8 bg-[#00a8e8]/60" />
//             </p>

//             <h2 className="font-space-grotesk text-3xl leading-tight font-medium tracking-tight text-white sm:text-4xl md:text-6xl">
//               Want to know more about the{" "}
//               <span className="bg-linear-to-r from-[#00a8e8] to-[#7fd8ff] bg-clip-text text-transparent">
//                 40th Anniversary
//               </span>
//               ?
//             </h2>

//             <p className="mt-5 max-w-xl font-manrope text-sm leading-relaxed text-gray-400 md:text-base">
//               Four decades of Computer Science at the University of Minho.
//               Discover the program, the speakers and everything happening
//               during the celebrations.
//             </p>

//             <Link
//               href={navLinks.Home}
//               className="group mt-10 inline-flex items-center gap-3 rounded-md bg-[#00a8e8] px-6 py-3 font-manrope text-sm font-semibold text-white transition-colors hover:bg-[#0bb8fa] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00a8e8]"
//             >
//               Back to homepage
//               <FaArrowRight
//                 size={12}
//                 className="transition-transform group-hover:translate-x-1"
//               />
//             </Link>
//           </div>
//         </div>
//       </motion.section>
//     </main>
//   );
// }