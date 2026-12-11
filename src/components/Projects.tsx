"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Reveal from "./Reveal";
import Shape from "./Shape";

// Real projects from the studio's 3D presentations; homeowners' names are left out.
const projects = [
  {
    title: "K2 Residence",
    description: "A double-height living room under ring chandeliers, a teal island kitchen, a bunk-bed kids' room and a lilac guest suite, tied together by white marble floors.",
    scope: "Full home",
    year: "3D design",
    image: "/work/living-k2-staircase.webp",
    alt: "K2 Residence living room with a floating staircase and indoor garden",
    gallery: ["/work/living-k2-curved-sofa.webp", "/work/living-k2-marble-tv-wall.webp", "/work/kitchen-k2-teal-island.webp", "/work/kids-k2-bunk-room.webp", "/work/bedroom-k2-lilac.webp"],
  },
  {
    title: "Heritage modern apartment",
    description: "Arched doorways, brass-framed mirrors and patterned marble inlays run from the living room through a play area, a rose-red kitchen and a carved-wood pooja room.",
    scope: "Full home",
    year: "2026",
    image: "/work/kitchen-heritage-rose.webp",
    alt: "Rose-red kitchen with glass-front cabinets",
    gallery: ["/work/living-heritage-arches.webp", "/work/pooja-heritage-carved.webp", "/work/balcony-heritage-checker.webp", "/work/bedroom-heritage-guest.webp"],
  },
  {
    title: "Sage & blue family home",
    description: "Sage-green arched feature walls frame the living and dining areas, with a soft-blue modular kitchen and a jali-inspired pooja unit.",
    scope: "Full home",
    year: "2025",
    image: "/work/dining-sage-arch.webp",
    alt: "Dining area with a sage-green arched wall and terracotta chairs",
    gallery: ["/work/living-sage-arch.webp", "/work/kitchen-sage-blue.webp"],
  },
];

type Project = (typeof projects)[number] & { pdf?: string };

export default function Projects() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const show = (p: Project) => {
    setOpen(p);
    dialog.current?.showModal();
  };

  return (
    <section className="relative isolate overflow-hidden bg-cream py-20 md:py-36 px-6 md:px-10" id="portfolio">
      <Shape kind="pinwheel" className="left-[3%] bottom-10 w-[clamp(5.625rem,9*var(--vw),8.75rem)]" />
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="eyebrow text-taupe">Our portfolio</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="headline text-ink text-[clamp(2.8rem,6.5*var(--vw),6rem)] mt-8">
              Every home begins with a different <em>story.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 max-w-lg space-y-4 text-taupe leading-relaxed">
              <p>No two people live the same way. So why should their homes look the same?</p>
              <p>Every project starts with its own concept, shaped by the people who will live there.</p>
            </div>
          </Reveal>

          <ul className="mt-14 border-t border-ink/30">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={0.2 + i * 0.08}>
                <li className="border-b border-ink/30">
                  <button
                    type="button"
                    onClick={() => show(p)}
                    className="group w-full text-left py-7 grid sm:grid-cols-[1fr_auto] gap-x-8 gap-y-2 items-baseline"
                  >
                    <h3 className="font-serif text-3xl md:text-4xl text-ink group-hover:translate-x-2 transition-transform duration-500">
                      {p.title}
                    </h3>
                    <span className="eyebrow text-taupe">
                      {p.scope} · {p.year}
                    </span>
                    <p className="sm:col-span-2 text-taupe leading-relaxed max-w-xl">{p.description}</p>
                    <span className="sm:col-span-2 eyebrow text-ink mt-2 flex items-center gap-3">
                      View project
                      <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">→</span>
                    </span>
                  </button>
                </li>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <Link href="/book" className="btn btn-ink mt-12">
              Start your project →
            </Link>
          </Reveal>
        </div>

        {/* Film-strip frame, as on the reference's portfolio block */}
        <Reveal className="lg:col-span-5 flex lg:justify-end" delay={0.15}>
          <div className="w-[16.25rem] md:w-[18.75rem] border border-ink/60 bg-blush p-2.5 space-y-2.5 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.5)]">
            {projects.map((p) => (
              <button
                key={p.image}
                type="button"
                onClick={() => show(p)}
                aria-label={`View ${p.title}`}
                className="group relative block w-full aspect-[4/5] overflow-hidden"
              >
                <Image src={p.image} alt={p.alt} fill sizes="300px" className="photo" />
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      {/* Project detail. A native <dialog>: Esc closes it, focus is trapped, and clicking the backdrop closes it too. */}
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="w-[min(72rem,calc(100vw-2rem))] max-h-[calc(100dvh-2rem)] p-0 bg-cream text-ink backdrop:bg-ink/70 backdrop:backdrop-blur-sm"
      >
        {open && (
          <div className="p-6 md:p-10">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="eyebrow text-taupe">
                  {open.scope} · {open.year}
                </p>
                <h3 className="headline text-[clamp(2.4rem,5*var(--vw),4.5rem)] mt-4">{open.title}</h3>
              </div>
              <button type="button" onClick={() => dialog.current?.close()} className="eyebrow border border-ink/40 px-4 py-3 hover:bg-ink hover:text-cream transition-colors">
                Close ✕
              </button>
            </div>
            <p className="mt-6 max-w-2xl text-taupe leading-relaxed md:text-lg">{open.description}</p>
            {open.pdf && (
              <a href={open.pdf} target="_blank" rel="noopener" className="btn btn-ink mt-8">
                View project PDF →
              </a>
            )}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[open.image, ...open.gallery].map((src, i) => (
                <div key={src} className={`relative overflow-hidden ${i === 0 ? "sm:col-span-2 aspect-[16/9]" : "aspect-[4/3]"}`}>
                  <Image src={src} alt={i === 0 ? open.alt : ""} fill sizes="(min-width: 640px) 70vw, 100vw" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
