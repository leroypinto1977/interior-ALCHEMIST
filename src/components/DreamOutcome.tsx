"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import ArcSeam from "./ArcSeam";
import Reveal from "./Reveal";
import Shape from "./Shape";

const outcomes = [
  { title: "A distinct design identity", text: "One central concept connects every room, giving your home a character of its own.", image: "/work/living-k2-staircase.webp" },
  { title: "Storage, made invisible", text: "Custom storage built into the design, so every room stays clear and calm.", image: "/work/foyer-cane.webp" },
  { title: "Lighting that creates atmosphere", text: "From bright, energising mornings to warm, relaxing evenings, lighting designed around how you live.", image: "/work/living-k2-curved-sofa.webp" },
  { title: "Materials with character", text: "Stone, wood and fabrics chosen for depth, warmth and how they feel to the touch.", image: "/work/pooja-heritage-carved.webp" },
  { title: "Designed around your lifestyle", text: "How you cook, entertain, relax and spend time with your family shapes every space.", image: "/work/dining-cane.webp" },
];

const num = (i: number) => String(i + 1).padStart(2, "0");

function Heading({ center = false }: { center?: boolean }) {
  return (
    <div className={center ? "text-center max-w-4xl mx-auto" : "max-w-4xl"}>
      <Reveal>
        <p className="eyebrow text-taupe">Outcome of Alchemist process</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="headline text-ink text-[clamp(2.8rem,6*var(--vw),5.5rem)] mt-8">
          A home that feels <em>beautiful,</em> personal, and uniquely <em>yours.</em> Every single day.
        </h2>
      </Reveal>
    </div>
  );
}

// Option 1: numbered cards that fill dark on hover.
function Cards() {
  return (
    <>
      <Heading center />
      <ul className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-ink/20">
        {outcomes.map((o, i) => (
          <Reveal key={o.title} delay={0.1 + i * 0.06} className="flex">
            <li className="group relative isolate flex-1 flex flex-col p-6 md:p-7 border-r border-b border-ink/20 overflow-hidden min-h-[18rem]">
              <span aria-hidden className="absolute inset-0 -z-10 bg-ink origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <span className="font-serif text-5xl text-taupe transition-colors duration-500 group-hover:text-cream/60">{num(i)}</span>
              <h3 className="font-serif text-2xl text-ink mt-auto pt-10 transition-colors duration-500 group-hover:text-cream">{o.title}</h3>
              <p className="mt-3 text-sm text-taupe leading-relaxed transition-colors duration-500 group-hover:text-cream/80">{o.text}</p>
            </li>
          </Reveal>
        ))}
      </ul>
    </>
  );
}

// Option 2: a list on the right; the photo on the left changes to match the outcome you point at.
function Spotlight() {
  const [active, setActive] = useState(0);
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20 items-center">
      <Reveal className="lg:col-span-5">
        <div className="relative aspect-[4/5] overflow-hidden">
          {outcomes.map((o, i) => (
            <Image
              key={o.image}
              src={o.image}
              alt=""
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className={`object-cover transition-all duration-700 ease-out ${i === active ? "opacity-100 scale-100" : "opacity-0 scale-105"}`}
            />
          ))}
          <span className="absolute left-4 bottom-4 eyebrow bg-cream text-ink px-3 py-2">{num(active)} / {num(outcomes.length - 1)}</span>
        </div>
      </Reveal>
      <div className="lg:col-span-7">
        <Heading />
        <ul className="mt-12 border-t border-ink/20">
          {outcomes.map((o, i) => (
            <Reveal key={o.title} delay={0.15 + i * 0.06}>
              <li
                tabIndex={0}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                className="group grid grid-cols-[auto_1fr] gap-x-6 py-5 border-b border-ink/20 cursor-default outline-none"
              >
                <span className={`eyebrow pt-2 transition-colors ${i === active ? "text-oxblood" : "text-taupe"}`}>{num(i)}</span>
                <div>
                  <h3 className={`font-serif text-2xl md:text-3xl transition-all duration-500 ${i === active ? "text-oxblood translate-x-2" : "text-ink"}`}>{o.title}</h3>
                  <p className="mt-2 text-taupe leading-relaxed max-w-lg">{o.text}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </div>
  );
}

// Option 3: five tall photo tiles; the description rises on hover (always shown on touch screens).
function Tiles() {
  return (
    <>
      <Heading center />
      <ul className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {outcomes.map((o, i) => (
          <Reveal key={o.title} delay={0.1 + i * 0.06}>
            <li className="group relative aspect-[3/4] lg:aspect-[2/3] overflow-hidden text-cream">
              <Image src={o.image} alt="" fill sizes="(min-width: 1024px) 20vw, 50vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.08]" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="eyebrow text-cream/70">{num(i)}</span>
                <h3 className="font-serif text-2xl leading-tight mt-2">{o.title}</h3>
                <p className="text-sm text-cream/80 leading-relaxed mt-2 [@media(hover:hover)]:max-h-0 [@media(hover:hover)]:opacity-0 overflow-hidden transition-all duration-500 group-hover:max-h-40 group-hover:opacity-100">
                  {o.text}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </>
  );
}

// Option 4: editorial rows with large numerals; a thumbnail slides in on hover.
function Editorial() {
  return (
    <>
      <Heading />
      <ul className="mt-16 border-t border-ink">
        {outcomes.map((o, i) => (
          <Reveal key={o.title} delay={0.1 + i * 0.06}>
            <li className="group grid grid-cols-[auto_1fr] md:grid-cols-[8rem_1fr_1.2fr_9rem] gap-x-6 md:gap-x-10 gap-y-2 items-center py-6 border-b border-ink/30">
              <span className="font-serif text-5xl md:text-7xl text-oxblood leading-none row-span-2 md:row-span-1">{num(i)}</span>
              <h3 className="headline text-ink text-[clamp(1.8rem,2.8*var(--vw),2.75rem)] transition-transform duration-500 group-hover:translate-x-2">{o.title}</h3>
              <p className="text-taupe leading-relaxed">{o.text}</p>
              <div className="hidden md:block relative aspect-[4/3] overflow-hidden">
                <Image src={o.image} alt="" fill sizes="150px" className="object-cover transition-all duration-500 ease-out [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:translate-x-4 group-hover:opacity-100 group-hover:translate-x-0" />
              </div>
            </li>
          </Reveal>
        ))}
      </ul>
    </>
  );
}

const options = [Cards, Spotlight, Tiles, Editorial];

// Four layouts for the client to compare: add ?outcome=1, 2, 3 or 4 to the URL. Option 1 is the default.
// ponytail: once the client picks one, delete the other three and this switch.
export default function DreamOutcome() {
  const [option, setOption] = useState(0);
  useEffect(() => {
    const n = Number(new URLSearchParams(window.location.search).get("outcome"));
    if (n >= 1 && n <= options.length) setOption(n - 1);
  }, []);
  const Option = options[option];

  return (
    <section className="relative isolate overflow-hidden bg-cream py-20 md:py-36 px-6 md:px-10" id="vision">
      <Shape kind="hatch-circle" className="left-[3%] top-10 w-[clamp(5.625rem,9*var(--vw),8.75rem)]" />
      <ArcSeam half="top" side="right" />
      <div className="max-w-7xl mx-auto">
        <Option />
      </div>
    </section>
  );
}
