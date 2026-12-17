import Image from "next/image";
import Link from "next/link";

const nav = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Campus life", href: "#life" },
  { label: "Admissions", href: "#admissions" },
];

const facts = [
  { value: "30+ years", label: "Serving families in General Santos City" },
  { value: "K to 12", label: "Preschool through Senior High School" },
  { value: "Known by name", label: "Small classes with teachers who pay attention" },
];

const programs = [
  {
    name: "Preschool",
    age: "Ages 4 to 5",
    desc: "Play-based learning that builds confidence, curiosity, and early faith habits.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Elementary",
    age: "Grades 1 to 6",
    desc: "Strong foundations in reading, math, and character in a caring classroom.",
    img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Junior High",
    age: "Grades 7 to 10",
    desc: "Growing skill and conviction through guided academics and mentorship.",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Senior High",
    age: "Grades 11 to 12",
    desc: "Practical preparation for college, work, and life with values that hold.",
    img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop",
  },
];

const values = [
  {
    title: "Faith that shapes daily life",
    desc: "Christian formation is woven into lessons, relationships, and school culture.",
  },
  {
    title: "Teaching that expects growth",
    desc: "Clear instruction and steady support help students build real skill and confidence.",
  },
  {
    title: "A community that knows your child",
    desc: "Teachers and staff partner with families so no learner gets lost in the crowd.",
  },
];

const steps = [
  { n: "01", title: "Ask", desc: "Send your questions by phone, email, or the form below." },
  { n: "02", title: "Visit", desc: "Tour the campus and meet the people who will teach your child." },
  { n: "03", title: "Enroll", desc: "Bring the requirements and we’ll guide you through the process." },
];

const notes = [
  {
    quote:
      "Hope Christian School has been a second home for our child. We’ve seen real growth in academics, faith, and kindness.",
    by: "Parent, Elementary",
  },
  {
    quote:
      "The teachers truly know their students. The caring environment made all the difference for our family.",
    by: "Parent, Junior High",
  },
];

function ArrowRight() {
  return (
    <svg className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-5 5 5-5 5" />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="bg-cream text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-forest focus:ring-2 focus:ring-forest">
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-cream/94 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="#" className="flex items-center gap-3" aria-label="Hope Christian School home">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-forest text-gold">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3v18M7 8h10" strokeLinecap="round" />
              </svg>
            </span>
            <span className="leading-none">
              <span className="block font-serif text-[17px] font-semibold tracking-tight text-forest">Hope Christian School</span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.24em] text-ink/55">General Santos City</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-ink/70 transition-colors hover:text-forest">
                {n.label}
              </a>
            ))}
            <a href="#admissions" className="inline-flex items-center rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream transition hover:bg-moss active:translate-y-[1px]">
              Book a campus visit
            </a>
          </nav>

          <a href="#admissions" className="inline-flex items-center rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream md:hidden">
            Book a campus visit
          </a>
        </div>
      </header>

      <main id="main">
        <section className="hero-surface grain relative overflow-hidden pt-24">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:px-8 lg:pb-20 lg:pt-14">
            <div className="relative z-10 lg:col-span-6">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">
                General Santos City · K to 12
              </p>
              <h1 className="mt-6 max-w-[620px] font-serif text-5xl font-semibold leading-[0.96] tracking-[-0.03em] text-forest text-balance sm:text-6xl">
                A school where your child is known.
              </h1>
              <p className="mt-7 max-w-[32rem] text-lg leading-relaxed text-ink/72">
                Hope Christian School pairs strong academics with character and faith formation, from Preschool to Senior High.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a href="#admissions" className="btn-primary">Book a campus visit</a>
                <a href="#programs" className="btn-ghost group">See our programs <ArrowRight /></a>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] ring-1 ring-forest/10 shadow-soft">
                <Image
                  src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop"
                  alt="Students learning together in a bright classroom"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent" />
              </div>
              <div className="absolute bottom-6 left-6 max-w-[280px] rounded-2xl bg-white/95 p-5 shadow-soft ring-1 ring-forest/8 backdrop-blur-sm">
                <p className="font-serif text-2xl font-semibold tracking-tight text-forest">Enrollment open</p>
                <p className="mt-1 text-sm leading-relaxed text-ink/65">School Year 2026–2027. Preschool to Senior High.</p>
              </div>
            </div>
          </div>

          <div className="border-t border-forest/10 bg-white/60">
            <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-3 lg:px-8">
              {facts.map((f) => (
                <div key={f.label} className="flex gap-4 md:block">
                  <p className="font-serif text-2xl font-semibold tracking-tight text-forest">{f.value}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-ink/62 md:mt-2">{f.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">About the school</p>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-forest text-balance sm:text-5xl">
                Built on faith. Focused on growth.
              </h2>
              <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-ink/72">
                We believe every child is a gift. Our teachers create a safe, steady environment where students are challenged to learn well and guided to live with wisdom and compassion.
              </p>
              <div className="relative mt-10 aspect-[4/5] overflow-hidden rounded-[1.5rem] ring-1 ring-forest/10">
                <Image
                  src="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1200&auto=format&fit=crop"
                  alt="Students walking together on campus"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>

            <div className="lg:col-span-7 lg:pt-16">
              <div className="divide-y divide-forest/10 border-y border-forest/10">
                {values.map((v, i) => (
                  <div key={v.title} className="grid gap-3 py-8 sm:grid-cols-12 sm:gap-6">
                    <p className="font-serif text-lg text-gold sm:col-span-2">0{i + 1}</p>
                    <div className="sm:col-span-10">
                      <h3 className="text-xl font-semibold tracking-tight text-forest">{v.title}</h3>
                      <p className="mt-3 max-w-[38rem] text-base leading-relaxed text-ink/68">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-10 max-w-[34rem] font-serif text-2xl leading-snug tracking-tight text-forest">
                “Train up a child in the way he should go.” <span className="text-ink/45">Proverbs 22:6</span>
              </p>
            </div>
          </div>
        </section>

        <section id="programs" className="bg-sand/70 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">Programs</p>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-forest text-balance sm:text-5xl">
                Learning that fits every stage.
              </h2>
              <p className="mt-5 max-w-[36rem] text-base leading-relaxed text-ink/70">
                One community, a clear path from a child’s first classroom to graduation.
              </p>
            </div>

            <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
              {programs.map((p) => (
                <article key={p.name} className="group">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-forest/5 ring-1 ring-forest/10">
                    <Image
                      src={p.img}
                      alt={`${p.name} students in class`}
                      fill
                      className="object-cover transition duration-500 ease-out group-hover:scale-[1.02]"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-forest/10 pb-4">
                    <h3 className="font-serif text-2xl font-semibold tracking-tight text-forest">{p.name}</h3>
                    <p className="text-sm text-ink/55">{p.age}</p>
                  </div>
                  <p className="mt-4 max-w-[30rem] text-sm leading-relaxed text-ink/68">{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="life" className="py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-5">
                <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">Campus life</p>
                <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-forest text-balance sm:text-5xl">
                  A place to belong.
                </h2>
              </div>
              <p className="max-w-[30rem] text-base leading-relaxed text-ink/70 lg:col-span-5 lg:col-start-8">
                Learning here goes beyond lessons. Students find friends, practice responsibility, and grow in confidence.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-12">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.25rem] ring-1 ring-forest/10 md:col-span-7 md:aspect-auto md:min-h-[520px]">
                <Image
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1600&auto=format&fit=crop"
                  alt="Teacher guiding students during a class activity"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                />
              </div>
              <div className="grid gap-4 md:col-span-5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] ring-1 ring-forest/10">
                  <Image
                    src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200&auto=format&fit=crop"
                    alt="Students in a school hallway"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
                <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] ring-1 ring-forest/10">
                  <Image
                    src="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1200&auto=format&fit=crop"
                    alt="Happy students together on campus"
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 40vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="admissions" className="bg-sand/70 py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
            <div className="lg:col-span-5">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">Admissions</p>
              <h2 className="mt-5 font-serif text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-forest text-balance sm:text-5xl">
                Let’s talk about your child.
              </h2>
              <p className="mt-6 max-w-[30rem] text-base leading-relaxed text-ink/72">
                Enrollment for School Year 2026–2027 is open. We’ll help you find the right program and walk you through the next steps.
              </p>

              <div className="mt-10 space-y-7">
                {steps.map((s) => (
                  <div key={s.n} className="flex gap-4">
                    <span className="pt-0.5 font-serif text-sm text-gold">{s.n}</span>
                    <div>
                      <h3 className="text-base font-semibold text-forest">{s.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-ink/66">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 border-t border-forest/10 pt-8">
                <p className="text-sm font-semibold text-forest">School office</p>
                <div className="mt-4 space-y-3 text-sm text-ink/70">
                  <p className="flex items-start gap-3">
                    <svg className="mt-0.5 h-4 w-4 flex-none text-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path strokeLinecap="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/><path strokeLinecap="round" d="M19.5 10.5c0 7.5-7.5 10.5-7.5 10.5S4.5 18 4.5 10.5a7.5 7.5 0 1 1 15 0z"/></svg>
                    <span>General Santos City, South Cotabato, Philippines</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <svg className="h-4 w-4 flex-none text-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path strokeLinecap="round" d="M2 5.5C2 4.12 3.12 3 4.5 3h2A1.5 1.5 0 0 1 8 4.5v2A1.5 1.5 0 0 1 6.8 7.98 11 11 0 0 0 16.02 17.2 1.5 1.5 0 0 1 17.5 16h2a1.5 1.5 0 0 1 1.5 1.5v2A2.5 2.5 0 0 1 18.5 22C9.94 22 2 14.06 2 5.5z"/></svg>
                    <a className="hover:text-forest" href="tel:+63835520000">(083) 552-0000</a>
                  </p>
                  <p className="flex items-center gap-3">
                    <svg className="h-4 w-4 flex-none text-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path strokeLinecap="round" d="M21.75 7.5v9a2.25 2.25 0 0 1-2.25 2.25h-15A2.25 2.25 0 0 1 2.25 16.5v-9m19.5 0A2.25 2.25 0 0 0 19.5 5.25h-15A2.25 2.25 0 0 0 2.25 7.5m19.5 0-8.69 5.793a1.5 1.5 0 0 1-1.62 0L2.25 7.5"/></svg>
                    <a className="hover:text-forest" href="mailto:info@hopechristianschool.edu.ph">info@hopechristianschool.edu.ph</a>
                  </p>
                  <p className="flex items-center gap-3">
                    <svg className="h-4 w-4 flex-none text-moss" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="8.25"/><path strokeLinecap="round" d="M12 7.5v4.5l3 1.5"/></svg>
                    <span>Monday to Friday, 8:00 AM to 4:00 PM</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-[1.5rem] bg-white p-7 shadow-soft ring-1 ring-forest/8 sm:p-10">
                <h3 className="font-serif text-3xl font-semibold tracking-tight text-forest">Request enrollment info</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/62">
                  Share a few details and the school office will get back to you.
                </p>

                <form className="mt-8 space-y-5" action="https://formspree.io/f/your-form-id" method="POST">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="label">Parent or guardian name</span>
                      <input name="name" required className="field" placeholder="Full name" autoComplete="name" />
                    </label>
                    <label className="block">
                      <span className="label">Phone number</span>
                      <input name="phone" required className="field" placeholder="09XX XXX XXXX" autoComplete="tel" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="label">Email address</span>
                    <input type="email" name="email" className="field" placeholder="you@example.com" autoComplete="email" />
                  </label>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block">
                      <span className="label">Program of interest</span>
                      <select name="program" className="field" defaultValue="">
                        <option value="" disabled>Select a program</option>
                        <option>Preschool</option>
                        <option>Elementary</option>
                        <option>Junior High School</option>
                        <option>Senior High School</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="label">Learner’s age or grade</span>
                      <input name="level" className="field" placeholder="e.g. Grade 4" />
                    </label>
                  </div>
                  <label className="block">
                    <span className="label">Message <span className="font-normal text-ink/45">(optional)</span></span>
                    <textarea name="message" rows={4} className="field resize-y" placeholder="Questions, preferred visit time, or anything we should know." />
                  </label>
                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-ink/50 sm:max-w-[260px]">
                      By submitting, you agree to be contacted by the school office.
                    </p>
                    <button type="submit" className="btn-primary w-full sm:w-auto">
                      Send inquiry
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-forest/10 py-16">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.22em] text-moss">From families</p>
              <h2 className="mt-5 font-serif text-3xl font-semibold tracking-tight text-forest text-balance">
                Trusted by parents in GenSan.
              </h2>
            </div>
            <div className="grid gap-8 md:grid-cols-2 lg:col-span-8">
              {notes.map((n) => (
                <figure key={n.by} className="border-t border-forest/10 pt-6">
                  <blockquote className="text-base leading-relaxed text-ink/72">“{n.quote}”</blockquote>
                  <figcaption className="mt-4 text-sm font-medium text-forest">{n.by}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-forest/10 bg-forest text-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-gold">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3v18M7 8h10" strokeLinecap="round" />
                </svg>
              </span>
              <span className="font-serif text-lg font-semibold tracking-tight">Hope Christian School</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/72">
              Christ-centered education for families in General Santos City, from Preschool to Senior High School.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold/90">School</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/78">
              {nav.map((n) => (
                <li key={n.href}><a className="transition hover:text-white" href={n.href}>{n.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold/90">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-cream/78">
              <li>General Santos City, South Cotabato</li>
              <li><a className="transition hover:text-white" href="tel:+63835520000">(083) 552-0000</a></li>
              <li><a className="transition hover:text-white" href="mailto:info@hopechristianschool.edu.ph">info@hopechristianschool.edu.ph</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>© {new Date().getFullYear()} General Santos Hope Christian School. All rights reserved.</p>
            <p>General Santos City, Philippines</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
