import { BookingForm } from "@/components/BookingForm";

const classes = [
  {
    name: "Reformer Pilates",
    level: "All levels",
    length: "50 min",
    body: "Spring-loaded resistance for full-body strength, control and posture. Max 8 people per class.",
  },
  {
    name: "Mat Pilates",
    level: "Beginner friendly",
    length: "45 min",
    body: "Classic Pilates on the mat. Core strength and mobility you can feel after the very first session.",
  },
  {
    name: "Prenatal Pilates",
    level: "From week 12",
    length: "45 min",
    body: "Gentle, safe movement led by a certified prenatal instructor. Breathing, pelvic floor and comfort.",
  },
  {
    name: "Private session",
    level: "1-on-1",
    length: "55 min",
    body: "A plan built around your body and goals — ideal after an injury or if you want faster progress.",
  },
];

const steps = [
  { title: "Book your free trial", body: "Pick a class and a time of day. Takes under a minute." },
  { title: "Meet your instructor", body: "Arrive 10 minutes early for a short intake and a studio tour." },
  { title: "Choose what fits", body: "Liked it? Pick a plan. Didn't? No follow-up sales calls, promise." },
];

const plans = [
  { name: "Drop-in", price: "€24", unit: "per class", features: ["Any group class", "Valid 1 month", "No commitment"] },
  {
    name: "Monthly",
    price: "€119",
    unit: "per month",
    features: ["Unlimited group classes", "1 guest pass / month", "Pause anytime"],
    featured: true,
  },
  { name: "10-class card", price: "€199", unit: "€19.90 per class", features: ["Any group class", "Valid 4 months", "Shareable with a partner"] },
];

const faqs = [
  {
    q: "I've never done Pilates. Is that okay?",
    a: "Absolutely — most of our members started with zero experience. Every class offers easier and harder options, and your instructor will check in with you.",
  },
  {
    q: "What should I bring?",
    a: "Comfortable clothes and grip socks (we sell them at the desk for €12). Mats, towels and water are provided.",
  },
  {
    q: "Can I join with an injury?",
    a: "Often, yes. Mention it in the booking form and we'll suggest the right class — or a private session to start safely.",
  },
  {
    q: "How does cancelling work?",
    a: "Cancel up to 12 hours before a class at no cost. Monthly plans can be paused or stopped with one email.",
  },
];

function Logo() {
  return (
    <a href="#" className="flex items-center gap-2 font-serif text-xl text-ink">
      <span aria-hidden className="inline-block h-6 w-6 rounded-full border-[3px] border-clay" />
      Halden Pilates
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-ink/5 bg-cream/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Logo />
          <div className="hidden items-center gap-8 text-sm text-ink/70 md:flex">
            <a href="#classes" className="hover:text-ink">Classes</a>
            <a href="#pricing" className="hover:text-ink">Pricing</a>
            <a href="#faq" className="hover:text-ink">FAQ</a>
          </div>
          <a
            href="#book"
            className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-cream transition hover:bg-clay"
          >
            Free trial
          </a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-14 md:grid-cols-2 md:pb-28 md:pt-20">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full bg-sage/15 px-3 py-1 text-sm text-ink/80">
                <span className="h-2 w-2 rounded-full bg-sage" /> New members get their first class free
              </p>
              <h1 className="font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
                Stronger core.
                <br />
                <span className="italic text-clay">Calmer mind.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
                Small-group Reformer and Mat Pilates with instructors who actually know your name. Max 8 people
                per class, so you never get lost in the crowd.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#book"
                  className="rounded-full bg-ink px-7 py-4 text-center font-medium text-cream transition hover:bg-clay"
                >
                  Book your free class
                </a>
                <a
                  href="#classes"
                  className="rounded-full border border-ink/20 px-7 py-4 text-center font-medium text-ink transition hover:border-ink"
                >
                  See the classes
                </a>
              </div>
              <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-ink/10 pt-6">
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink/50">Classes / week</dt>
                  <dd className="mt-1 font-serif text-3xl">42</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink/50">Max per class</dt>
                  <dd className="mt-1 font-serif text-3xl">8</dd>
                </div>
                <div>
                  <dt className="text-xs uppercase tracking-wider text-ink/50">First class</dt>
                  <dd className="mt-1 font-serif text-3xl">Free</dd>
                </div>
              </dl>
            </div>

            {/* Decorative composition instead of stock photos */}
            <div aria-hidden className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-0 rounded-[40%_60%_55%_45%/50%_45%_55%_50%] bg-sand" />
              <div className="absolute left-[12%] top-[14%] h-[58%] w-[58%] rounded-full bg-clay/85" />
              <div className="absolute bottom-[10%] right-[8%] h-[42%] w-[42%] rounded-full bg-sage/80 mix-blend-multiply" />
              <div className="absolute bottom-[22%] left-[18%] h-3 w-[64%] rotate-[-8deg] rounded-full bg-ink" />
              <div className="absolute right-[14%] top-[10%] rounded-2xl bg-white px-4 py-3 text-sm shadow-lg">
                <p className="font-medium text-ink">Next class</p>
                <p className="text-ink/60">Reformer · 18:30</p>
              </div>
            </div>
          </div>
        </section>

        {/* Classes */}
        <section id="classes" className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <div className="max-w-2xl">
              <p className="text-sm font-medium uppercase tracking-wider text-clay">Classes</p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Find the class that fits you</h2>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {classes.map((c) => (
                <article
                  key={c.name}
                  className="flex flex-col rounded-3xl bg-cream p-6 ring-1 ring-ink/5 transition hover:-translate-y-1 hover:shadow-md"
                >
                  <h3 className="font-serif text-2xl">{c.name}</h3>
                  <p className="mt-2 text-sm text-ink/60">
                    {c.level} · {c.length}
                  </p>
                  <p className="mt-4 flex-1 leading-relaxed text-ink/75">{c.body}</p>
                  <a href="#book" className="mt-6 text-sm font-medium text-clay hover:underline">
                    Try it free →
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">How your first visit works</h2>
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-ink pt-6">
                  <span className="font-serif text-5xl text-clay">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="bg-ink py-20 text-cream md:py-28">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-sm font-medium uppercase tracking-wider text-clay">Pricing</p>
            <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Simple plans, no hidden fees</h2>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {plans.map((p) => (
                <div
                  key={p.name}
                  className={`rounded-3xl p-8 ${
                    p.featured ? "bg-clay text-white" : "bg-white/5 ring-1 ring-white/10"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-medium">{p.name}</h3>
                    {p.featured && (
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs">Most popular</span>
                    )}
                  </div>
                  <p className="mt-6 font-serif text-5xl">{p.price}</p>
                  <p className="mt-1 text-sm opacity-70">{p.unit}</p>
                  <ul className="mt-8 space-y-3 text-sm">
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-2">
                        <span aria-hidden>✓</span>
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking */}
        <section id="book" className="scroll-mt-20 py-20 md:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[1fr_1.2fr]">
            <div>
              <p className="text-sm font-medium uppercase tracking-wider text-clay">Free trial</p>
              <h2 className="mt-3 font-serif text-4xl tracking-tight sm:text-5xl">Your first class is on us</h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/70">
                Tell us what you&apos;d like to try and when suits you. We&apos;ll confirm your spot by email — no
                payment details needed.
              </p>
              <ul className="mt-8 space-y-3 text-ink/80">
                <li>✓ Instructor intake before class</li>
                <li>✓ Grip socks discount on your first visit</li>
                <li>✓ No sales pressure afterwards</li>
              </ul>
            </div>
            <BookingForm />
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-sand/60 py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-5">
            <h2 className="font-serif text-4xl tracking-tight sm:text-5xl">Questions</h2>
            <div className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                    {f.q}
                    <span className="text-2xl text-clay transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-ink/70">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-ink/10 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 text-sm text-ink/60 md:flex-row">
          <Logo />
          <p>Concept project — Halden Pilates is a fictional studio built as a portfolio demo.</p>
        </div>
      </footer>
    </>
  );
}
