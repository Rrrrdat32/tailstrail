"use client";

import Link from "next/link";
import { useState } from "react";
import { CheckIcon } from "./Icons";
import { PlusIcon } from "./FieldIcons";

export type Checklist = { slug: string; title: string; tag: string; items: string[] };
export type TestNote = { slug: string; title: string; label: string; bestForNote: string; careNote: string };

type Props = { checklists: Checklist[]; notes: TestNote[]; disclaimer: string };

/** Tabbed packing checklists with tick boxes, plus expandable field-test notes. */
export default function FieldNotes({ checklists, notes, disclaimer }: Props) {
  const [active, setActive] = useState(0);
  const [ticked, setTicked] = useState<Record<string, boolean>>({});
  const list = checklists[active] ?? checklists[0];
  if (!list) return null;

  const done = list.items.filter((_, i) => ticked[list.slug + ":" + i]).length;
  const pct = list.items.length ? Math.round((done / list.items.length) * 100) : 0;

  return (
    <section aria-labelledby="notes-title" className="border-y-2 border-coal bg-coal text-sand">
      <div className="grid-paper-dark">
        <div className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 border-b-2 border-sand/25 pb-5 md:flex-row md:items-end">
            <div>
              <p className="stencil text-trail">Section 04 · Field notes</p>
              <h2 id="notes-title" className="mt-2 font-display text-5xl font-extrabold uppercase leading-none tracking-tight sm:text-6xl">
                Checklists &amp; field-test notes
              </h2>
            </div>
            <p className="max-w-md text-sand/70">Tick items off as you pack. Nothing is saved or sent anywhere; it just helps you check the bag at the door.</p>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div role="tablist" aria-label="Packing checklists" className="grid border-2 border-sand/30 sm:grid-cols-2 xl:grid-cols-4">
                {checklists.map((c, i) => {
                  const on = i === active;
                  return (
                    <button
                      key={c.slug}
                      type="button"
                      role="tab"
                      id={"tab-" + c.slug}
                      aria-controls={"panel-" + c.slug}
                      aria-selected={on}
                      onClick={() => setActive(i)}
                      className={
                        "border-b border-sand/15 px-3 py-2.5 text-left transition-colors sm:border-r " +
                        (on ? "bg-trail text-white" : "text-sand/70 hover:bg-coal-soft hover:text-sand")
                      }
                    >
                      <span className="stencil block">{c.tag}</span>
                      <span className="mt-0.5 line-clamp-2 block text-xs leading-snug opacity-85">{c.title}</span>
                    </button>
                  );
                })}
              </div>
              <div role="tabpanel" id={"panel-" + list.slug} aria-labelledby={"tab-" + list.slug} className="border-2 border-t-0 border-sand/30 bg-coal-soft p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-display text-2xl font-bold uppercase leading-tight">{list.title}</h3>
                  <span className="stencil text-trail">
                    {done}/{list.items.length} packed
                  </span>
                </div>
                <div className="mt-3 h-2 bg-sand/10">
                  <div className="h-full bg-trail transition-[width] duration-300" style={{ width: pct + "%" }} />
                </div>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {list.items.map((item, i) => {
                    const key = list.slug + ":" + i;
                    const on = Boolean(ticked[key]);
                    return (
                      <li key={key}>
                        <label
                          className={
                            "flex cursor-pointer items-start gap-3 border px-3 py-2.5 text-sm leading-snug transition-colors " +
                            (on ? "border-trail bg-trail/10 text-sand/60 line-through" : "border-sand/15 hover:border-sand/40")
                          }
                        >
                          <input type="checkbox" className="sr-only" checked={on} onChange={() => setTicked((t) => ({ ...t, [key]: !t[key] }))} />
                          <span
                            aria-hidden="true"
                            className={"mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center border-2 " + (on ? "border-trail bg-trail text-white" : "border-sand/50")}
                          >
                            {on && <CheckIcon className="h-3 w-3" />}
                          </span>
                          {item}
                        </label>
                      </li>
                    );
                  })}
                </ul>
                <Link
                  href={"/guides/" + list.slug}
                  className="mt-6 inline-flex items-center gap-2 font-display text-lg font-bold uppercase text-trail transition-colors hover:text-sand"
                >
                  Read the full field note <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <p className="stencil text-trail">Field-test notes</p>
              <div className="mt-3 divide-y divide-sand/15 border-y-2 border-sand/30">
                {notes.map((n) => (
                  <details key={n.slug} className="group">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3.5 [&::-webkit-details-marker]:hidden">
                      <span>
                        <span className="stencil block text-sand/50">{n.label}</span>
                        <span className="font-semibold">{n.title}</span>
                      </span>
                      <PlusIcon className="h-4 w-4 shrink-0 text-trail transition-transform group-open:rotate-45" />
                    </summary>
                    <div className="space-y-2 pb-4 text-sm leading-relaxed text-sand/80">
                      <p>
                        <span className="stencil mr-2 text-trail">Used for</span>
                        {n.bestForNote}
                      </p>
                      <p>
                        <span className="stencil mr-2 text-trail">Care</span>
                        {n.careNote}
                      </p>
                      <Link href={"/products/" + n.slug} className="inline-block font-semibold text-sand underline decoration-trail decoration-2 underline-offset-2 hover:text-trail">
                        Field data
                      </Link>
                    </div>
                  </details>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-sand/55">{disclaimer}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
