"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Reveal from "./Reveal";
import { FAQS } from "@/lib/data";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-600 uppercase tracking-[0.3em] text-gold">
            FAQ
          </p>
          <h2 className="mt-4 text-4xl font-700 tracking-tight sm:text-5xl">
            Questions, answered
          </h2>
        </Reveal>

        <div className="mt-12 divide-y divide-charcoal/10 border-y border-charcoal/10">
          {FAQS.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.q}>
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-600">{faq.q}</span>
                  <Plus
                    size={20}
                    className={`shrink-0 text-gold transition-transform duration-300 ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-6 pr-8 leading-relaxed text-charcoal/65">
                      {faq.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm text-charcoal/55">
          Still curious? Email us at{" "}
          <a
            href="mailto:hello@ovo.kitchen"
            className="font-600 text-charcoal underline-offset-2 hover:underline"
          >
            hello@ovo.kitchen
          </a>
        </p>
      </div>
    </section>
  );
}
