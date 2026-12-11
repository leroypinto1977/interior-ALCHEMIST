import Shape from "./Shape";
import Reveal from "./Reveal";

const painPoints = [
  "Designs copied from catalogues and trends",
  "Beautiful rooms that don't feel connected",
  "Expensive materials without a cohesive vision",
  "Standardised interiors with no individuality",
  "Spaces that look impressive but don't reflect your lifestyle",
];

export default function Problem() {
  return (
    <section className="relative isolate overflow-hidden bg-oxblood text-cream py-20 md:py-36 px-6 md:px-10" id="challenges">
      <Shape kind="hatching" className="bg-cream/10 left-[4%] bottom-10 w-[clamp(11.25rem,20*var(--vw),18.75rem)]" />
      <Shape kind="waves" className="bg-cream/15 -right-6 -top-6 w-[clamp(9.375rem,16*var(--vw),15.625rem)]" />
      {/* Both columns stretch to the same height: the left text spreads top to bottom, and the pain-point
          rows share out the right column's height evenly, so the two sides end on the same line. */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-0 lg:items-stretch">
        <div className="lg:col-span-5 lg:pr-16 lg:border-r lg:border-cream/30 flex flex-col">
          <Reveal>
            <p className="eyebrow text-cream/70">The biggest problem</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="headline text-[clamp(2.8rem,6*var(--vw),5.5rem)] mt-8">
              A <em>beautiful</em> home isn&apos;t always a home that feels like <em>yours.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.2} className="mt-10 lg:mt-auto lg:pt-10">
            <p className="font-serif italic text-2xl md:text-3xl">Your home deserves more than beautiful interiors.</p>
            <p className="mt-3 text-cream/70 max-w-sm leading-relaxed">
              The finest materials and the latest designs aren&apos;t enough on their own. Without one idea holding them together, a home can still end up looking like everyone else&apos;s.
            </p>
          </Reveal>
        </div>

        <ul className="lg:col-span-7 lg:pl-16 flex flex-col border-t border-cream/30">
          {painPoints.map((text, i) => (
            <Reveal key={text} delay={0.1 + i * 0.06} className="lg:flex-1 flex">
              <li className="group relative isolate flex-1 flex items-center gap-6 py-6 px-4 -mx-4 border-b border-cream/30 overflow-hidden">
                {/* cream panel wipes in from the left; the cross turns and the text slides over */}
                <span aria-hidden className="absolute inset-0 -z-10 bg-cream origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100" />
                <span aria-hidden className="font-serif text-3xl leading-none text-cream/70 transition-all duration-500 group-hover:text-oxblood group-hover:rotate-90">
                  ×
                </span>
                <span className="text-lg md:text-2xl font-light transition-all duration-500 group-hover:text-oxblood group-hover:translate-x-2">{text}</span>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
