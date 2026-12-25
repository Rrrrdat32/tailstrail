import Image from "next/image";
import Link from "next/link";
import CategoryBento from "@/components/CategoryBento";
import GuideIndex from "@/components/GuideIndex";
import PawDivider from "@/components/PawDivider";
import PetPackBuilder from "@/components/PetPackBuilder";
import PetShelf from "@/components/PetShelf";
import PetSwitcher from "@/components/PetSwitcher";
import { sizeTagStyle } from "@/components/SizeTags";
import { CatIcon, DogIcon, PawPrint } from "@/components/PetIcons";
import { ArrowIcon, CheckIcon, ShieldIcon, SparkIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { sizeTagOrder } from "@/data/fieldSpecs";
import { guides } from "@/data/guides";
import { products } from "@/data/products";
import { site } from "@/lib/site";

const moments = [
  { src: "/images/lifestyle/park-walk.png", alt: "A border collie on a leash in the park", label: "Dogs on leashes", href: "/category/walking-travel", tint: "bg-forest-mist" },
  { src: "/images/lifestyle/cat-nap.png", alt: "A tabby cat curled up in a round bed", label: "Cats lounging", href: "/category/home-comfort", tint: "bg-butter" },
  { src: "/images/lifestyle/car-trip.png", alt: "A beagle on a covered back seat beside a travel carrier", label: "Travel crates & seat covers", href: "/category/home-comfort", tint: "bg-sky" },
  { src: "/images/lifestyle/play-puzzle.png", alt: "A puppy and a kitten with a treat puzzle and a chew toy", label: "Treat puzzles & chews", href: "/category/training-play", tint: "bg-trail-glow" },
];

const promises = [
  { Icon: SparkIcon, title: "Practical notes, not hype", text: "Every pick gets a short, honest note on what it is good at and who it suits." },
  { Icon: CheckIcon, title: "Size tags on every card", text: "Small, Medium, Large and Cat-Friendly tags help you narrow things down fast." },
  { Icon: ShieldIcon, title: "Everyday care only", text: "Grooming means brushes, wipes and towels. We never make medical or veterinary claims." },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "TailsTrail dog and cat gear picks",
          itemListElement: products.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: site.url + "/products/" + p.slug,
            name: p.title,
          })),
        }}
      />

      <section className="paw-scatter relative overflow-hidden">
        <span className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-butter/70" aria-hidden="true" />
        <span className="absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-forest-mist" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-site gap-12 px-4 pb-14 pt-10 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8 lg:pt-14">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-coal bg-paper px-3 py-1 text-sm font-bold text-coal">
              <PawPrint className="h-4 w-4 text-trail" /> The dog &amp; cat gear shop
            </span>
            <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.02] text-coal sm:text-6xl xl:text-7xl">
              Gear for{" "}
              <span className="relative inline-block text-trail">
                Happy Tails
                <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full" aria-hidden="true">
                  <path d="M2 8 Q 22 1 42 7 T 82 7 T 122 7 T 162 7 T 198 6" fill="none" stroke="#114B1A" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </span>{" "}
              on Every Trail
            </h1>
            <p className="mt-6 font-display text-2xl font-medium text-forest">Walks, Road Trips &amp; Cozy Naps for Dogs &amp; Cats</p>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-ink-soft">
              Hand-picked harnesses, travel carriers, cozy beds, chew toys and everyday grooming gear, each with a practical note, size tags and a link to Amazon.
            </p>
            <div className="mt-7">
              <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">Who are you shopping for?</p>
              <PetSwitcher size="lg" className="mt-3 flex-wrap" label="Who are you shopping for?" />
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#pack" className="btn-pop">
                Build your pet&rsquo;s pack <ArrowIcon className="h-5 w-5" />
              </Link>
              <Link href="#shops" className="btn-soft">
                Shop by category
              </Link>
            </div>
            <ul className="mt-7 flex flex-wrap items-center gap-2" aria-label="Size tags used on every card">
              <li className="text-xs font-bold uppercase tracking-wide text-ink-soft">Every pick is tagged</li>
              {sizeTagOrder.map((t) => (
                <li key={t} className={"rounded-full border-2 border-coal px-3 py-1 text-xs font-bold text-coal " + sizeTagStyle[t]}>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-6">
            <div className="relative aspect-[3/2] overflow-hidden rounded-[2.5rem] border-2 border-coal bg-forest-mist shadow-pop">
              <Image
                src="/images/lifestyle/hero-dog-cat.png"
                alt="A happy dog in a harness and a curious cat on a sunny trail"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <span className="absolute -left-2 top-6 inline-flex -rotate-3 items-center gap-2 rounded-2xl border-2 border-coal bg-paper px-3 py-2 font-display text-sm font-semibold text-coal shadow-pop-sm sm:-left-5">
              <DogIcon className="h-5 w-5 text-forest" /> Trail-ready harnesses
            </span>
            <span className="absolute -right-2 top-1/3 inline-flex rotate-3 items-center gap-2 rounded-2xl border-2 border-coal bg-butter px-3 py-2 font-display text-sm font-semibold text-coal shadow-pop-sm sm:-right-4">
              <CatIcon className="h-5 w-5 text-forest" /> Cat-friendly picks
            </span>
            <div className="absolute -bottom-8 right-4 w-40 rotate-2 overflow-hidden rounded-3xl border-2 border-coal bg-paper shadow-pop sm:w-56">
              <div className="relative aspect-[3/2]">
                <Image src="/images/lifestyle/cat-nap.png" alt="A cat napping in a cozy round bed" fill sizes="224px" className="object-cover" />
              </div>
              <p className="border-t-2 border-coal px-3 py-1.5 font-display text-sm font-semibold text-coal">Cozy naps sorted</p>
            </div>
            <span className="absolute -bottom-6 left-4 inline-flex items-center gap-2 rounded-full border-2 border-coal bg-trail px-4 py-2 font-display text-sm font-semibold text-white shadow-pop-sm">
              <PawPrint className="h-4 w-4" /> {products.length} hand-picked favourites
            </span>
          </div>
        </div>
      </section>

      <PawDivider className="mt-6" />

      <section aria-labelledby="moments-title" className="mx-auto max-w-site px-4 pt-12 sm:px-6 lg:px-8">
        <h2 id="moments-title" className="text-center font-display text-3xl font-semibold text-coal sm:text-4xl">
          Made for the best moments with your pets
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {moments.map((m, i) => (
            <li key={m.src}>
              <Link href={m.href} className={"group block overflow-hidden rounded-3xl border-2 border-coal bg-paper transition-all hover:-translate-y-1 hover:shadow-pop " + (i % 2 ? "lg:mt-6" : "")}>
                <div className={"relative aspect-[4/3] " + m.tint}>
                  <Image src={m.src} alt={m.alt} fill sizes="(max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <p className="flex items-center justify-between gap-2 px-4 py-3 font-display text-base font-semibold text-coal sm:text-lg">
                  {m.label}
                  <ArrowIcon className="h-4 w-4 shrink-0 text-trail transition-transform group-hover:translate-x-1" />
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="shops" aria-labelledby="shops-title" className="mx-auto max-w-site px-4 pt-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-bold uppercase tracking-wide text-trail-deep">Shop by category</p>
          <h2 id="shops-title" className="mt-1 font-display text-4xl font-semibold leading-tight text-coal sm:text-5xl">
            Four little shops, one happy pet
          </h2>
        </div>
        <div className="mt-8">
          <CategoryBento />
        </div>
      </section>

      <PawDivider label="Build your pet's pack" tone="orange" className="mt-20" />

      <section id="pack" aria-labelledby="pack-title" className="mx-auto max-w-site px-4 pt-10 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pack-title" className="font-display text-4xl font-semibold leading-tight text-coal sm:text-5xl">
            Build Your Pet&rsquo;s Pack
          </h2>
          <p className="mt-3 text-lg text-ink-soft">Pick your pet and where you are headed. The gear that fits the trip lights up, with a quick checklist to take along.</p>
        </div>
        <div className="mt-10">
          <PetPackBuilder />
        </div>
      </section>

      <section aria-label="Product picks" className="mt-20 border-y-2 border-coal bg-paper">
        <div className="mx-auto max-w-site px-4 py-16 sm:px-6 lg:px-8">
          <PetShelf />
        </div>
      </section>

      <section aria-labelledby="guides-title" className="mx-auto max-w-site px-4 pt-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-wide text-trail-deep">Editorial guides</p>
            <h2 id="guides-title" className="mt-1 font-display text-4xl font-semibold leading-tight text-coal sm:text-5xl">
              Checklists for pet parents
            </h2>
          </div>
          <Link href="/guides" className="btn-soft self-start sm:self-auto">
            All {guides.length} guides
          </Link>
        </div>
        <div className="mt-8">
          <GuideIndex guides={guides.slice(0, 3)} />
        </div>
      </section>

      <section aria-labelledby="promise-title" className="mx-auto max-w-site px-4 pt-20 sm:px-6 lg:px-8">
        <h2 id="promise-title" className="sr-only">
          How TailsTrail picks gear
        </h2>
        <ul className="grid gap-6 md:grid-cols-3">
          {promises.map(({ Icon, title, text }) => (
            <li key={title} className="rounded-blob border-2 border-coal/15 bg-paper p-6">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-white">
                <Icon className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-coal">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 rounded-2xl border-2 border-forest/20 bg-forest-mist px-5 py-4 text-sm leading-relaxed text-forest-deep">
          <strong>Not veterinary advice.</strong> {site.vetDisclaimer}
        </p>
      </section>
    </>
  );
}
