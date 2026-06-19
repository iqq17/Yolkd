import { Droplets, SlidersHorizontal, Egg } from "lucide-react";
import Reveal from "./Reveal";
import { STEPS } from "@/lib/data";

const STEP_ICONS = [Droplets, SlidersHorizontal, Egg];

export default function HowItWorks() {
  return (
    <section id="how" className="bg-charcoal py-20 text-cream sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold">
            How It Works
          </p>
          <h2 className="mt-4 text-4xl font-700 tracking-tight sm:text-5xl">
            Three steps to a flawless egg
          </h2>
          <p className="mt-4 text-cream/60">
            No app. No menu. No timer math. Just fill, set, and enjoy.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => {
            const Icon = STEP_ICONS[i];
            return (
              <Reveal key={step.n} delay={i * 120}>
                <div className="group relative h-full rounded-3xl border border-cream/10 bg-cream/[0.03] p-8 transition-colors hover:border-gold/40">
                  <span className="text-sm font-700 tracking-widest text-gold">
                    {step.n}
                  </span>
                  <div className="mt-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gold/15 text-gold">
                    <Icon size={26} strokeWidth={1.6} />
                  </div>
                  <h3 className="mt-6 text-2xl font-700">{step.title}</h3>
                  <p className="mt-3 leading-relaxed text-cream/60">
                    {step.copy}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
