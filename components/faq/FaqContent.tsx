"use client";
import { useMemo, useState } from "react";
import { Illustration } from "@/components/Duotone";
import { Reveal } from "@/components/motion";
import { SplitReveal } from "@/components/SplitReveal";
import { TransitionLink } from "@/components/transition";
import { faqs } from "@/lib/faq";

export default function FaqContent() {
  const [open, setOpen] = useState<number | null>(0);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(faqs.map((f) => f.category)))],
    []
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter(
      (f) =>
        (category === "All" || f.category === category) &&
        (!q || `${f.q} ${f.a}`.toLowerCase().includes(q))
    );
  }, [query, category]);

  return (
    <>
      <section className="pt-32 pb-10 container-edge">
        <Reveal><span className="eyebrow">FAQ</span></Reveal>
        <SplitReveal as="h1" className="display text-[clamp(2.2rem,5.5vw,4rem)] mt-4 max-w-3xl">Questions, answered.</SplitReveal>
        <p className="mt-4 text-ink-soft max-w-2xl">
          Buying, selling, payment holds, handoff, refunds and account safety on Gali. Use the filters to find your question.
        </p>
      </section>
      <section className="section container-edge grid lg:grid-cols-[1.4fr_1fr] gap-12">
        <div>
          <label htmlFor="faq-search" className="eyebrow">Search questions</label>
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(null); }}
            placeholder="Try refunds, verification, handoff"
            className="mt-2 w-full rounded-xl border border-line bg-white px-4 py-3 text-sm text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-acid"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => { setCategory(c); setOpen(null); }}
                aria-pressed={category === c}
                className={`min-h-11 rounded-xl border px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer ${category === c ? "border-ink bg-acid text-ink" : "border-line bg-white text-ink-soft hover:border-ink"}`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-6 divide-y divide-line border-t border-line">
            {visible.length === 0 ? (
              <p className="py-8 text-sm text-ink-faint">No questions matched that search. Try a different word or open the support pill.</p>
            ) : (
              visible.map((f) => {
                const index = faqs.indexOf(f);
                const isOpen = open === index;
                return (
                  <div key={f.q} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : index)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-acid"
                    >
                      <span className="font-display font-semibold text-lg">{f.q}</span>
                      <span className={`grid place-items-center w-8 h-8 shrink-0 rounded-full border border-ink transition-transform ${isOpen ? "rotate-45" : ""}`}>
                        <Illustration name="spark" className="w-4 h-4" />
                      </span>
                    </button>
                    {isOpen && <p className="mt-3 text-ink-soft max-w-2xl">{f.a}</p>}
                  </div>
                );
              })
            )}
          </div>
        </div>
        <Reveal>
          <div className="card p-8 sticky top-24">
            <span className="grid place-items-center w-12 h-12 rounded-2xl bg-acid text-ink mb-4"><Illustration name="shield" className="w-7 h-7" /></span>
            <h3 className="font-display text-2xl font-bold">Still unsure?</h3>
            <p className="mt-2 text-ink-faint text-sm">Open the support pill in the app to chat on WhatsApp or send a report. You can also open the app and look around.</p>
            <div className="mt-5 flex flex-col gap-3">
              <a href="https://app.gali.com.ng" target="_blank" rel="noreferrer" className="btn btn-lime justify-center">Open the app</a>
              <TransitionLink href="/signup" className="btn btn-ghost justify-center">Create account</TransitionLink>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
