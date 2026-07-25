import type { Metadata } from "next";
import Image from "next/image";
import { MessageCircle, Check } from "lucide-react";
import PageHero from "@/components/PageHero";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { site, services, steps } from "@/lib/site";

export const metadata: Metadata = {
  title: site.pageMeta.services.title,
  description: site.pageMeta.services.description,
};

const DETAILS: Record<string, string[]> = {
  "Interior Detailing": [
    "Full vacuum & steam clean",
    "Seat & carpet shampoo",
    "Dash & door panel conditioning",
    "Upfront price before we start",
  ],
  "Exterior Wash & Wax": [
    "Hand wash & clay bar treatment",
    "Protective wax finish",
    "Wheel & tire cleaning",
    "Same-week scheduling",
  ],
  "Ceramic Coating": [
    "Long-lasting, UV-resistant layer",
    "Water-beading protective finish",
    "Deep gloss showroom shine",
    "Months of lasting protection",
  ],
  "Engine Bay Cleaning": [
    "Degreased & rinsed engine bay",
    "Dressed hoses & plastics",
    "Easier to spot leaks early",
    "Residential & commercial vehicles",
  ],
  "Headlight Restoration": [
    "Cloudy, yellowed lenses polished clear",
    "Improved nighttime visibility",
    "Cleaner front-end appearance",
    "Quick add-on to any package",
  ],
  "Mobile / At-Home Service": [
    "We bring water, power & the full kit",
    "Driveway, office lot or job site",
    "No drop-off, no waiting room",
    "In-and-out, done right the first time",
  ],
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Our services"
        title="Interior, exterior & ceramic — done right."
        desc="From a stained back seat to a full ceramic coating, or just a fresh wash and wax — mobile detailing that shows up and knows what it's doing."
      />

      <section className="container-x py-16 md:py-20">
        <div className="space-y-16">
          {services.map((s, i) => (
            <Reveal key={s.title}>
              <div
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative h-72 overflow-hidden rounded-lg md:h-80">
                  <Image src={s.img} alt={s.title} fill className="object-cover" />
                </div>
                <div>
                  <span className="kicker">{String(i + 1).padStart(2, "0")}</span>
                  <h2 className="mt-2 text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-bark">{s.desc}</p>
                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {(DETAILS[s.title] || []).map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm font-semibold text-char">
                        <Check size={16} className="mt-0.5 shrink-0 text-ember" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-grad mt-6 inline-flex items-center gap-2 rounded-md px-6 py-3 text-sm font-bold text-white shadow-lg shadow-ember/25 transition-transform hover:scale-[1.03]"
                  >
                    <MessageCircle size={15} /> Ask about {s.title.toLowerCase()}
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="container-x">
          <Reveal>
            <span className="kicker">How it works</span>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold md:text-4xl">
              From a message to a fresh detail.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 80}>
                <div>
                  <span className="font-display text-5xl font-bold text-sand">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-bark">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
