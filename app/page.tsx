import Image from "next/image";
import Link from "next/link";
import { CarTop } from "./components/CarTop";
import { PlayStoreButton } from "./components/PlayStoreButton";
import raceShot from "./images/race.jpg";
import { cars, site } from "./lib/site";

const features = [
  {
    title: "Traffic that behaves",
    body: "Cars, vans and trucks hold their lanes at their own speed. Pass close without touching and your nitro refills.",
    icon: "M3 13h2l2-5h10l2 5h2M6 17a2 2 0 1 0 0-.01M18 17a2 2 0 1 0 0-.01M5 13h14v4H5z",
  },
  {
    title: "Up to five AI rivals",
    body: "They change lanes around traffic, draft behind you and tune their cars as you upgrade yours.",
    icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9L12 3z",
  },
  {
    title: "Four roads, dry or wet",
    body: "Daylight highway, neon city, desert canyon and snowy pass. In the rain the car answers late and slides.",
    icon: "M13 2 4 14h6l-1 8 9-12h-6l1-8Z",
  },
  {
    title: "Upgrades worth saving for",
    body: "Spend coins on engine, handling and nitro for each of the five cars, and paint them any color.",
    icon: "M4 20h16M6 20V9l6-5 6 5v11M10 20v-6h4v6",
  },
  {
    title: "You hear the gears",
    body: "Six gears with revs that climb and drop at each change. Music, engine and effects have their own volume.",
    icon: "M4 10v4h4l5 4V6L8 10H4zm12-1a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12",
  },
  {
    title: "No internet permission",
    body: "The Android app cannot go online at all. No account, no ads, no tracking, and progress stays on your phone.",
    icon: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z",
  },
];

const steps = [
  { title: "Pick your car", body: "Choose from five cars in the Garage and give it your own color and driver name." },
  { title: "Set up the race", body: "Choose the road, the weather, the distance and how many rivals you want to face." },
  { title: "Race to the line", body: "Steer with the pads, a wheel or by tilting. Tap or hold anywhere else on the screen for nitro." },
];

const faqs = [
  { q: "Does it need an internet connection?", a: "No. The game works fully offline." },
  { q: "Which phones does it run on?", a: "Android 7.0 or newer. On slower phones the game draws less scenery to stay smooth." },
  { q: "What is the Daily Run?", a: "One road, weather and goal that change every midnight and are the same for every player. Finishing it keeps your streak going. You can miss one day without losing it." },
  { q: "Will it send me notifications?", a: "Only if you turn the reminder on. It is one reminder a day at the hour you pick, it skips days you have already driven, and it goes quiet if you stop playing." },
  { q: "Is my data collected?", a: "No. Your progress and settings are saved only on your device. See the Privacy Policy for details." },
  { q: "How do I reset my progress?", a: "Open Options in the game and tap Reset progress." },
];

function Stat({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-20 text-[11px] font-semibold uppercase tracking-wider text-dim">{label}</span>
      <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
        <span className="block h-full rounded-full" style={{ width: `${value * 100}%`, background: color }} />
      </span>
    </div>
  );
}

function SectionTitle({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-4xl sm:text-5xl">{title}</h2>
      {sub ? <p className="mt-4 text-dim">{sub}</p> : null}
    </div>
  );
}

function PhoneMockup() {
  return (
    <div className="floaty relative mx-auto w-[260px] sm:w-[290px]">
      <div className="absolute -inset-10 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-[2.6rem] border-[10px] border-[#1f232d] shadow-2xl">
        <Image
          src={raceShot}
          alt="Racing three rivals down a desert highway at sunset, at 176 km/h"
          sizes="290px"
          preload
        />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="bg-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 py-16 md:grid-cols-[1.1fr_1fr] md:py-24">
          <div>
            <h1 className="text-6xl leading-[0.95] sm:text-7xl">
              Highway racing with <span className="text-primary-text">no internet</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-dim">
              Find the gap, pass close to fill your nitro and beat the AI rivals to the line. A new road opens every day,
              and the whole game fits in a small download.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="#download"
                className="rounded-xl bg-primary px-6 py-3.5 font-semibold text-white shadow-lg shadow-primary/25 transition-colors hover:bg-primary-hover"
              >
                Get the app
              </Link>
              <Link
                href="#features"
                className="rounded-xl border border-line bg-surface px-6 py-3.5 font-semibold transition-colors hover:border-white/20"
              >
                See features
              </Link>
            </div>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-8">
              <div>
                <dt className="text-xs text-dim">Cars</dt>
                <dd className="mt-1 text-2xl font-bold">5</dd>
              </div>
              <div>
                <dt className="text-xs text-dim">AI rivals</dt>
                <dd className="mt-1 text-2xl font-bold">Up to 5</dd>
              </div>
              <div>
                <dt className="text-xs text-dim">Roads</dt>
                <dd className="mt-1 text-2xl font-bold">4</dd>
              </div>
            </dl>
          </div>
          <PhoneMockup />
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-line bg-bg-alt py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle title="Short races, real traffic" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-white/15">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary/12 text-primary-text">
                  <svg viewBox="0 0 24 24" className="h-5.5 w-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden>
                    <path d={f.icon} />
                  </svg>
                </span>
                <h3 className="mt-5 text-lg font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-6 text-dim">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Daily Run */}
      <section id="daily" className="border-t border-line py-20 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 md:grid-cols-2">
          <div>
            <h2 className="text-4xl sm:text-5xl">A new road every midnight</h2>
            <p className="mt-5 max-w-lg text-lg leading-8 text-dim">
              Every player gets the same Daily Run: one road, one kind of weather and one goal for up to three stars. Three
              small missions change with it. Finish the run on days in a row and the coin reward grows.
            </p>
          </div>
          <ul className="divide-y divide-line rounded-2xl border border-line bg-surface">
            {[
              ["Day 1", "30 coins"],
              ["Day 3", "50 coins"],
              ["Day 7", "150 coins"],
              ["Missed a day?", "One is forgiven, then earned back every 7 days"],
            ].map(([when, what]) => (
              <li key={when} className="flex items-baseline justify-between gap-6 px-6 py-4">
                <span className="shrink-0 font-semibold">{when}</span>
                <span className="text-right text-dim">{what}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Cars */}
      <section id="cars" className="border-t border-line py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle title="Five cars. One finish line." sub="Each car has its own shape and feel. Find the one that fits how you drive." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {cars.map((c) => (
              <div key={c.name} className="flex flex-col rounded-2xl border border-line bg-surface p-5">
                <div className="grid h-36 place-items-center rounded-xl bg-bg">
                  <CarTop color={c.color} className="h-28" />
                </div>
                <p className="mt-4 text-[11px] font-bold uppercase tracking-widest text-dim">{c.body}</p>
                <h3 className="mt-1 text-lg font-bold">{c.name}</h3>
                <p className="mt-1 text-sm text-dim">{c.tagline}</p>
                <div className="mt-4 space-y-2">
                  <Stat label="Speed" value={c.stats.speed} color="#ff6b76" />
                  <Stat label="Accel" value={c.stats.accel} color="#f8fafc" />
                  <Stat label="Handling" value={c.stats.handling} color="#f5b83d" />
                  <Stat label="Nitro" value={c.stats.nitro} color="#38bdf8" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to play */}
      <section id="how-to-play" className="border-t border-line bg-bg-alt py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <SectionTitle title="Easy to learn. Hard to master." />
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-surface p-6">
                <span className="text-sm font-bold text-primary-text">0{i + 1}</span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-6 text-dim">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mx-auto mt-10 grid max-w-3xl gap-4 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <kbd className="flex gap-1 rounded-lg border border-line bg-bg px-3 py-1.5" aria-label="Left and right pads">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M15 5l-7 7 7 7" /></svg>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M9 5l7 7-7 7" /></svg>
              </kbd>
              <span className="text-sm text-dim">Steer</span>
            </div>
            <div className="flex items-center gap-3">
              <kbd className="rounded-lg border border-accent/40 bg-accent/10 px-3 py-1.5 text-sm font-bold text-accent">Screen</kbd>
              <span className="text-sm text-dim">Tap or hold for nitro</span>
            </div>
            <div className="flex items-center gap-3">
              <kbd className="rounded-lg border border-line bg-bg px-3 py-1.5 text-sm font-bold">II</kbd>
              <span className="text-sm text-dim">Pause</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-line py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-5">
          <SectionTitle title="Questions" />
          <div className="mt-12 divide-y divide-line rounded-2xl border border-line bg-surface">
            {faqs.map((f) => (
              <details key={f.q} className="group px-6 py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {f.q}
                  <span className="text-xl text-dim transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-6 text-dim">{f.a}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-dim">
            Still have a question?{" "}
            <Link href="/contact" className="font-semibold text-primary-text hover:underline">
              Contact us
            </Link>
          </p>
        </div>
      </section>

      {/* Download */}
      <section id="download" className="border-t border-line px-5 py-20 sm:py-28">
        <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-line bg-surface px-6 py-14 text-center sm:px-14">
          <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />
          <h2 className="relative text-3xl font-bold tracking-tight sm:text-4xl">Ready to race?</h2>
          <p className="relative mx-auto mt-4 max-w-md text-dim">
            {site.name} for Android. No ads, no account, no tracking.
          </p>
          <div className="relative mt-8 flex justify-center">
            <PlayStoreButton />
          </div>
        </div>
      </section>
    </>
  );
}
