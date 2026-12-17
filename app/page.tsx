import Image from "next/image";
import Link from "next/link";

const nav = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Campus Life", href: "#life" },
  { label: "Admissions", href: "#admissions" },
  { label: "Contact", href: "#contact" },
];

const stats = [
  { value: "30+", label: "Years of faithful service" },
  { value: "K-12", label: "Complete basic education" },
  { value: "15:1", label: "Student-teacher care" },
  { value: "100%", label: "Heart for every learner" },
];

const programs = [
  {
    name: "Preschool",
    age: "Ages 4-5",
    desc: "A gentle, play-rich beginning where curiosity is welcomed and faith is planted early.",
    img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Elementary",
    age: "Grades 1-6",
    desc: "Strong foundations in literacy, numeracy, and character, guided by caring teachers.",
    img: "https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Junior High School",
    age: "Grades 7-10",
    desc: "A formative season that grows competence, confidence, and Christlike character.",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Senior High School",
    age: "Grades 11-12",
    desc: "Purpose-driven preparation for college, vocation, and life with faith at the center.",
    img: "https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?q=80&w=1200&auto=format&fit=crop",
  },
];

const values = [
  {
    title: "Christ-Centered",
    desc: "Faith is not an add-on - it is the heart of how we teach, lead, and care.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 3v18M7 8h10" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: "Academic Excellence",
    desc: "A rigorous, thoughtful curriculum that challenges every learner to grow.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 6l8-3 8 3-8 3-8-3z" />
        <path d="M6 9v4c0 1.7 2.7 3 6 3s6-1.3 6-3V9" />
      </svg>
    ),
  },
  {
    title: "Character & Community",
    desc: "We nurture kindness, integrity, and a sense of belonging that lasts a lifetime.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2 4 4 0 0 1 7 2c0 5.6-7 10-7 10z" />
      </svg>
    ),
  },
];

const life = [
  {
    src: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    alt: "Students learning together in class",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1200&auto=format&fit=crop",
    alt: "Campus hallway",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1200&auto=format&fit=crop",
    alt: "Creative learning activities",
    span: "",
  },
  {
    src: "https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1200&auto=format&fit=crop",
    alt: "Happy students on campus",
    span: "md:col-span-2",
  },
];

const testimonials = [
  {
    quote:
      "Hope Christian School has been a second home for our child. We've seen her grow not just in academics, but in faith and kindness.",
    name: "A Grateful Parent",
    role: "Parent, Elementary",
  },
  {
    quote:
      "The teachers truly know their students. The small class sizes and caring environment made all the difference for our family.",
    name: "A School Parent",
    role: "Parent, Junior High",
  },
  {
    quote:
      "I graduated from Hope with more than a diploma - I left with values that guide me to this day.",
    name: "An Alumni",
    role: "Batch Graduate",
  },
];

function Leaf({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} fill="none" aria-hidden="true">
      <path d="M95 15C70 20 35 40 20 70c-6 12-7 25-3 35 15 2 30-3 42-12 22-16 36-45 36-78z" fill="currentColor" opacity="0.12"/>
      <path d="M22 102c18-20 38-38 68-62" stroke="currentColor" strokeWidth="1.5" opacity="0.25"/>
    </svg>
  );
}

function Arrow() {
  return <svg className="h-4 w-4 transition group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" d="M5 12h14m-6-5 5 5-5 5"/></svg>;
}

export default function Home() {
  return (
    <div className="bg-cream text-ink">
      {/* Header */}
      <header className="fixed top-0 z-50 w-full border-b border-forest/5 bg-cream/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <Link href="#" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-forest text-gold shadow-soft">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M12 3v18M7 8h10" strokeLinecap="round"/>
              </svg>
            </span>
            <div className="leading-tight">
              <p className="font-serif text-lg font-semibold tracking-tight text-forest">Hope Christian School</p>
              <p className="text-[11px] uppercase tracking-[0.22em] text-ink/55">General Santos City</p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="text-sm text-ink/70 transition hover:text-forest">
                {n.label}
              </a>
            ))}
            <a href="#admissions" className="btn-primary !px-6 !py-2.5">Enroll Now</a>
          </nav>
          <a href="#admissions" className="rounded-full bg-forest px-4 py-2 text-sm font-medium text-cream md:hidden">Enroll</a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-glow grain relative overflow-hidden pt-28">
        <Leaf className="absolute -right-10 top-24 h-72 w-72 text-forest" />
        <Leaf className="absolute -left-16 bottom-0 h-64 w-64 rotate-180 text-forest" />
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-10 lg:grid-cols-2 lg:pb-28 lg:pt-16">
          <div className="relative z-10">
            <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-forest/10 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wide text-forest shadow-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-gold"></span>
              A Christ-centered education in General Santos City
            </p>
            <h1 className="font-serif text-5xl font-semibold leading-[1.04] tracking-tight text-forest text-balance sm:text-6xl lg:text-7xl">
              Where young minds grow in{" "}
              <span className="relative italic text-moss">
                faith
                <svg className="absolute -bottom-2 left-0 w-full text-gold/70" viewBox="0 0 200 12" fill="none" aria-hidden="true">
                  <path d="M2 9c50-8 120-8 196 0" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                </svg>
              </span>{" "}
              &amp; excellence.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink/72">
              For over three decades, General Santos Hope Christian School has nurtured learners to become
              compassionate, capable, and anchored in hope.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a href="#admissions" className="btn-primary">Schedule a Visit</a>
              <a href="#programs" className="btn-outline group">Explore Programs <Arrow /></a>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-ink/60">
              <div className="flex -space-x-2">
                {["A","M","J","R"].map((l, i) => (
                  <span key={i} className="grid h-9 w-9 place-items-center rounded-full border-2 border-cream bg-sand font-serif text-xs font-semibold text-forest">{l}</span>
                ))}
              </div>
              <p>Trusted by families across General Santos City</p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 -z-0 rounded-[2.5rem] bg-gold/10 blur-2xl"></div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-forest/10">
              <Image
                src="https://images.unsplash.com/photo-1588072432836-e10032774350?q=80&w=1400&auto=format&fit=crop"
                alt="Students happily learning in a bright classroom"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest/35 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/90 p-5 backdrop-blur-md ring-1 ring-white/60">
                <p className="font-serif text-xl font-semibold text-forest">A place where every child is known.</p>
                <p className="mt-1 text-sm text-ink/65">Small classes. Caring teachers. Big futures.</p>
              </div>
            </div>
            <div className="absolute -right-2 top-8 rounded-2xl bg-forest px-5 py-4 text-cream shadow-soft sm:-right-6">
              <p className="font-serif text-lg font-semibold text-gold">Enrollment Open</p>
              <p className="text-xs text-cream/80">S.Y. 2026-2027</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-y border-forest/10 bg-white/80">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-12 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-serif text-3xl font-semibold text-forest sm:text-4xl">{s.value}</p>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About / Values */}
      <section id="about" className="relative overflow-hidden py-24 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-soft ring-1 ring-forest/10">
              <Image
                src="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1400&auto=format&fit=crop"
                alt="Students walking together on campus"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-2 rounded-2xl bg-white p-6 shadow-soft ring-1 ring-forest/5 sm:-left-6">
              <p className="font-serif text-3xl font-semibold text-forest">30+</p>
              <p className="mt-1 text-sm text-ink/60">Years of shaping<br/>lives with hope</p>
            </div>
            <div className="absolute -right-3 -top-4 hidden rounded-2xl bg-gold/15 p-6 backdrop-blur sm:block">
              <p className="max-w-[210px] font-serif text-lg italic leading-snug text-forest">
                “Train up a child in the way he should go…”
              </p>
              <p className="mt-2 text-xs font-medium tracking-wide text-ink/55">— Proverbs 22:6</p>
            </div>
          </div>
          <div>
            <p className="eyebrow">About Our School</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl text-balance">
              Rooted in faith. <span className="text-moss">Built for the future.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/72">
              General Santos Hope Christian School is a learning community where every child is known, valued,
              and challenged to reach their God-given potential. We pair strong academics with character
              formation, so our students grow into leaders who serve with wisdom and compassion.
            </p>
            <div className="mt-10 space-y-6">
              {values.map((v) => (
                <div key={v.title} className="flex gap-4">
                  <div className="grid h-12 w-12 flex-none place-items-center rounded-2xl bg-forest/8 text-forest ring-1 ring-forest/10">
                    {v.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-forest">{v.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink/68">{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <section id="programs" className="section-fade py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our Programs</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-forest sm:text-5xl text-balance">
              A path for every stage of learning
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink/68">
              From a child’s first steps in school to their leap into the future — we walk with them all the way.
            </p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {programs.map((p) => (
              <article key={p.name} className="group card overflow-hidden transition duration-300 hover:-translate-y-1.5">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={p.img} alt={p.name} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/20 to-transparent"></div>
                  <span className="absolute left-4 top-4 rounded-full bg-white/92 px-3 py-1 text-xs font-medium text-forest shadow-sm backdrop-blur">
                    {p.age}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold text-forest">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/68">{p.desc}</p>
                  <p className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-moss">
                    Learn more <span className="transition group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mission banner */}
      <section className="relative overflow-hidden bg-forest px-6 py-16 text-cream">
        <div className="absolute inset-0 opacity-10" style={{backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)", backgroundSize: "28px 28px"}}></div>
        <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-8 text-center md:flex-row md:text-left">
          <div className="grid h-16 w-16 flex-none place-items-center rounded-full bg-gold/15 text-gold ring-1 ring-gold/30">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 3v18M7 8h10" strokeLinecap="round"/></svg>
          </div>
          <div className="flex-1">
            <p className="font-serif text-2xl font-semibold leading-snug sm:text-3xl text-balance">
              Our mission is to provide quality, Christ-centered education that develops the whole child — mind, heart, and character.
            </p>
            <p className="mt-3 text-sm text-cream/70">General Santos Hope Christian School</p>
          </div>
          <a href="#admissions" className="inline-flex flex-none rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition hover:bg-gold/90">Join Our Family</a>
        </div>
      </section>

      {/* Campus Life */}
      <section id="life" className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Campus Life</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-forest sm:text-5xl text-balance">
                A joyful place to learn and belong
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-ink/68">
                Beyond the classroom, our students discover talents, build friendships, and grow in confidence.
              </p>
            </div>
            <a href="#admissions" className="group inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-moss">
              Come see our campus <Arrow />
            </a>
          </div>
          <div className="mt-12 grid auto-rows-[220px] gap-4 md:grid-cols-4">
            {life.map((img, i) => (
              <div key={i} className={`group relative overflow-hidden rounded-3xl shadow-soft ring-1 ring-forest/5 ${img.span}`}>
                <Image src={img.src} alt={img.alt} fill className="object-cover transition duration-700 group-hover:scale-105" sizes="(max-width: 768px) 100vw, 50vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent opacity-0 transition duration-300 group-hover:opacity-100"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why families choose us */}
      <section className="bg-forest py-24 text-cream sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-gold">Why Families Choose Hope</p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl text-balance">
                More than a school. <span className="text-gold/90">A community that cares.</span>
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-cream/78">
                We believe every child is a gift. That’s why we create a safe, nurturing environment where
                students are seen, supported, and inspired to become their best.
              </p>
              <ul className="mt-10 space-y-5">
                {[
                  "Dedicated, values-driven teachers who know every child",
                  "Safe and caring campus in the heart of General Santos City",
                  "Balanced focus on academics, character, and faith",
                  "Active partnership with parents and families",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-gold/20 text-gold ring-1 ring-gold/30">
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2"><path d="m5 12 4 4 10-8" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </span>
                    <span className="text-cream/85">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex gap-8 border-t border-white/10 pt-8">
                <div><p className="font-serif text-3xl font-semibold text-gold">Safe</p><p className="mt-1 text-sm text-cream/65">Caring environment</p></div>
                <div><p className="font-serif text-3xl font-semibold text-gold">Holistic</p><p className="mt-1 text-sm text-cream/65">Mind, heart, character</p></div>
                <div><p className="font-serif text-3xl font-semibold text-gold">Faithful</p><p className="mt-1 text-sm text-cream/65">Christ-centered</p></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <Image src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=900&auto=format&fit=crop" alt="Classroom learning" fill className="object-cover" sizes="25vw" />
                </div>
                <div className="rounded-3xl bg-moss/60 p-6 ring-1 ring-white/10">
                  <p className="font-serif text-3xl font-semibold text-gold">K-12</p>
                  <p className="mt-1 text-sm text-cream/80">Complete basic education program</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="rounded-3xl bg-white/10 p-6 backdrop-blur ring-1 ring-white/10">
                  <p className="font-serif text-3xl font-semibold text-gold">Faith</p>
                  <p className="mt-1 text-sm text-cream/80">Woven into every lesson and moment</p>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl ring-1 ring-white/10">
                  <Image src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=900&auto=format&fit=crop" alt="Students engaged in learning" fill className="object-cover" sizes="25vw" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">From Our Community</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight text-forest sm:text-5xl text-balance">
              Stories of hope and growth
            </h2>
            <p className="mt-5 text-lg text-ink/68">Hear from the families and alumni who make our community special.</p>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card p-8 transition duration-300 hover:-translate-y-1">
                <div className="flex gap-1 text-gold" aria-hidden="true">
                  {[...Array(5)].map((_,i)=>(<svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20"><path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/></svg>))}
                </div>
                <blockquote className="mt-5 leading-relaxed text-ink/72">“{t.quote}”</blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-forest/10 pt-5">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-sand font-serif font-semibold text-forest">{t.name.charAt(0)}</span>
                  <div>
                    <p className="font-semibold text-forest">{t.name}</p>
                    <p className="text-sm text-ink/55">{t.role}</p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Admissions / CTA + Form */}
      <section id="admissions" className="relative overflow-hidden bg-sand/60 py-24 sm:py-28">
        <Leaf className="absolute -right-10 bottom-10 h-72 w-72 text-forest" />
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-start">
          <div>
            <p className="eyebrow">Admissions</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl text-balance">
              Give your child a foundation that lasts.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/72">
              Enrollment for School Year 2026-2027 is now open. We’d love to meet your family, show you
              around, and help you find the right program for your child.
            </p>
            <div className="mt-10 space-y-6">
              {[
                { step: "1", title: "Inquire", desc: "Send us a message or give us a call. We’ll answer your questions." },
                { step: "2", title: "Visit", desc: "Schedule a campus tour and meet our caring teachers." },
                { step: "3", title: "Enroll", desc: "Submit the requirements and join the Hope family." },
              ].map((s) => (
                <div key={s.step} className="flex gap-4">
                  <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-forest font-serif font-semibold text-gold shadow-soft">{s.step}</span>
                  <div>
                    <p className="font-semibold text-forest">{s.title}</p>
                    <p className="text-sm leading-relaxed text-ink/68">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-2xl border border-forest/10 bg-white/80 p-6 shadow-sm">
              <p className="font-semibold text-forest">Need help with enrollment?</p>
              <p className="mt-1 text-sm text-ink/68">Call us or visit the school office during office hours.</p>
              <div className="mt-4 flex flex-wrap gap-4 text-sm">
                <a href="tel:+63835520000" className="inline-flex items-center gap-2 font-medium text-forest hover:text-moss">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" d="M2 5.5C2 4.12 3.12 3 4.5 3h2A1.5 1.5 0 0 1 8 4.5v2A1.5 1.5 0 0 1 6.8 7.98 11 11 0 0 0 16.02 17.2 1.5 1.5 0 0 1 17.5 16h2a1.5 1.5 0 0 1 1.5 1.5v2A2.5 2.5 0 0 1 18.5 22C9.94 22 2 14.06 2 5.5z"/></svg>
                  (083) 552-0000
                </a>
                <span className="text-ink/30">|</span>
                <span className="text-ink/65">Mon-Fri, 8:00 AM - 4:00 PM</span>
              </div>
            </div>
          </div>

          <div className="card p-8 sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-serif text-2xl font-semibold text-forest">Request Information</h3>
                <p className="mt-2 text-sm text-ink/60">Fill out the form and we’ll get back to you soon.</p>
              </div>
              <span className="rounded-full bg-forest/8 px-3 py-1 text-xs font-medium text-forest">SY 2026-2027</span>
            </div>
            <form className="mt-8 space-y-5" action="https://formspree.io/f/your-form-id" method="POST">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="block">
                  <span className="text-sm font-medium text-ink/80">Parent/Guardian Name</span>
                  <input name="name" required className="mt-2 w-full rounded-xl border border-forest/15 bg-cream/50 px-4 py-3 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/5" placeholder="Your full name" />
                </label>
                <label className="block">
                  <span className="text-sm font-medium text-ink/80">Contact Number</span>
                  <input name="phone" required className="mt-2 w-full rounded-xl border border-forest/15 bg-cream/50 px-4 py-3 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/5" placeholder="09XX XXX XXXX" />
                </label>
              </div>
              <label className="block">
                <span className="text-sm font-medium text-ink/80">Email Address</span>
                <input type="email" name="email" className="mt-2 w-full rounded-xl border border-forest/15 bg-cream/50 px-4 py-3 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/5" placeholder="you@example.com" />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink/80">Program of Interest</span>
                <select name="program" className="mt-2 w-full rounded-xl border border-forest/15 bg-cream/50 px-4 py-3 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/5">
                  <option>Preschool</option>
                  <option>Elementary</option>
                  <option>Junior High School</option>
                  <option>Senior High School</option>
                </select>
              </label>
              <label className="block">
                <span className="text-sm font-medium text-ink/80">Message (optional)</span>
                <textarea name="message" rows={4} className="mt-2 w-full rounded-xl border border-forest/15 bg-cream/50 px-4 py-3 text-sm outline-none transition focus:border-forest/40 focus:ring-4 focus:ring-forest/5" placeholder="Any questions or details we should know?" />
              </label>
              <button type="submit" className="w-full rounded-full bg-forest px-8 py-3.5 text-sm font-semibold text-cream shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-moss">
                Send Inquiry
              </button>
              <p className="text-center text-xs text-ink/50">By submitting, you agree to be contacted by our admissions team.</p>
            </form>
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer id="contact" className="bg-ink text-cream">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-cream/10 text-gold">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M12 3v18M7 8h10" strokeLinecap="round"/>
                </svg>
              </span>
              <p className="font-serif text-lg font-semibold">Hope Christian School</p>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-cream/68">
              Nurturing minds, forming character, and building a future anchored in hope — serving families in
              General Santos City.
            </p>
            <div className="mt-6 flex gap-3">
              {["facebook","instagram","youtube"].map((s) => (
                <span key={s} className="grid h-9 w-9 place-items-center rounded-full bg-white/8 text-cream/60 ring-1 ring-white/10" aria-label={s}>
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" opacity=".6"/></svg>
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">Quick Links</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/72">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="transition hover:text-white">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/72">
              <li className="flex gap-3">
                <svg className="mt-0.5 h-4 w-4 flex-none text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" d="M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0z"/><path strokeLinecap="round" d="M19.5 10.5c0 7.5-7.5 10.5-7.5 10.5S4.5 18 4.5 10.5a7.5 7.5 0 1 1 15 0z"/></svg>
                <span>General Santos City,<br/>South Cotabato, Philippines</span>
              </li>
              <li className="flex gap-3">
                <svg className="mt-0.5 h-4 w-4 flex-none text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" d="M2 5.5C2 4.12 3.12 3 4.5 3h2A1.5 1.5 0 0 1 8 4.5v2A1.5 1.5 0 0 1 6.8 7.98 11 11 0 0 0 16.02 17.2 1.5 1.5 0 0 1 17.5 16h2a1.5 1.5 0 0 1 1.5 1.5v2A2.5 2.5 0 0 1 18.5 22C9.94 22 2 14.06 2 5.5z"/></svg>
                <span>(083) 552-0000</span>
              </li>
              <li className="flex gap-3">
                <svg className="mt-0.5 h-4 w-4 flex-none text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5"><path strokeLinecap="round" d="M21.75 7.5v9a2.25 2.25 0 0 1-2.25 2.25h-15A2.25 2.25 0 0 1 2.25 16.5v-9m19.5 0A2.25 2.25 0 0 0 19.5 5.25h-15A2.25 2.25 0 0 0 2.25 7.5m19.5 0-8.69 5.793a1.5 1.5 0 0 1-1.62 0L2.25 7.5"/></svg>
                <span>info@hopechristianschool.edu.ph</span>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold">Office Hours</p>
            <ul className="mt-5 space-y-3 text-sm text-cream/72">
              <li className="flex justify-between"><span>Monday - Friday</span><span className="text-cream">8:00 AM - 4:00 PM</span></li>
              <li className="flex justify-between"><span>Saturday</span><span className="text-cream">By appointment</span></li>
              <li className="flex justify-between"><span>Sunday</span><span className="text-cream">Closed</span></li>
            </ul>
            <a href="#admissions" className="mt-7 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:bg-gold/90">
              Inquire Now
            </a>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-cream/50 sm:flex-row">
            <p>© {new Date().getFullYear()} General Santos Hope Christian School. All rights reserved.</p>
            <p>Built with care for the Hope community.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
