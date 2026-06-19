import Image from "next/image";
import Reveal from "./Reveal";
import { FEATURES } from "@/lib/data";
import { FEATURE_ICONS } from "./icons";

export default function Features() {
  return (
    <section id="features" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold">
              Features &amp; Benefits
            </p>
            <h2 className="mt-4 text-4xl font-700 tracking-tight sm:text-5xl">
              Designed to disappear into your routine
            </h2>
            <p className="mt-4 max-w-md text-charcoal/65">
              Every detail of the Yolkd Cooker earns its place on the counter — quiet,
              clean, and built to last.
            </p>
            <div className="relative mt-8 hidden aspect-square w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-card lg:block">
              <Image
                src="/product/angle-detail.svg"
                alt="Close-up of the Yolkd Cooker single dial"
                fill
                sizes="45vw"
                className="object-cover"
              />
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {FEATURES.map((feature, i) => {
              const Icon = FEATURE_ICONS[feature.icon];
              return (
                <Reveal key={feature.title} delay={(i % 2) * 100}>
                  <div className="h-full rounded-2xl border border-charcoal/10 bg-white/60 p-6 transition-all hover:-translate-y-1 hover:shadow-card">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/12 text-gold">
                      {Icon ? <Icon size={24} strokeWidth={1.6} /> : null}
                    </div>
                    <h3 className="mt-5 text-lg font-700">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-charcoal/60">
                      {feature.copy}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
