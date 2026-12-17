import type { ReactNode } from "react";

const nav = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "School life", href: "#life" },
  { label: "Admissions", href: "#admissions" },
];

const principles = [
  {
    title: "Known by name",
    desc: "Teachers pay attention to how each child learns, where they need help, and what helps them grow.",
  },
  {
    title: "Taught with care",
    desc: "Clear lessons, steady practice, and honest feedback give students a strong foundation for the next stage.",
  },
  {
    title: "Grounded in faith",
    desc: "Christian formation is part of the school day, not an extra. It shapes how we learn, work, and treat one another.",
  },
];

const programs = [
  {
    name: "Preschool",
    grades: "Ages 4 to 5",
    desc: "A gentle start built on play, language, routine, and early discovery.",
  },
  {
    name: "Elementary",
    grades: "Grades 1 to 6",
    desc: "Strong foundations in reading, writing, mathematics, and character.",
  },
  {
    name: "Junior High",
    grades: "Grades 7 to 10",
    desc: "Deeper academic skills with steady guidance through the teenage years.",
  },
  {
    name: "Senior High",
    grades: "Grades 11 to 12",
    desc: "Focused preparation for college, work, and responsible adult life.",
  },
];

const culture = [
  {
    title: "Worship",
    desc: "Prayer and biblical teaching are part of the rhythm of the school day.",
  },
  {
    title: "Work",
    desc: "Students learn to finish what they start and take pride in steady progress.",
  },
  {
    title: "Community",
    desc: "Teachers and families work together, so a child is supported in more than one place.",
  },
];

const steps = [
  {
    n: "01",
    title: "Call or write",
    desc: "Tell us your child’s age or grade and what you would like to know.",
  },
  {
    n: "02",
    title: "Visit the campus",
    desc: "See the classrooms, meet the teachers, and ask questions in person.",
  },
  {
    n: "03",
    title: "Complete enrollment",
    desc: "The school office will guide you through the requirements and next steps.",
  },
];

function Mark({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="21.25" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 10v28M16.5 18h15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M15 31.5c5.5-3.2 12.5-3.2 18 0" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h13m-5-5 5 5-5 5" />
    </svg>
  );
}

function SectionLabel({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`text-[11px] font-medium uppercase tracking-[0.24em] ${className || "text-moss"}`}>
      {children}
    </p>
  );
}

function ArrowLink({ href, children, light = false }: { href: string; children: ReactNode; light?: boolean }) {
  return (
    <a href={href} className={`arrow-link ${light ? "arrow-link--light" : ""}`}>
      <span className="arrow-link__icon">
        <Arrow />
      </span>
      <span className="arrow-link__label">{children}</span>
    </a>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:text-cream">
        Skip to content
      </a>

      <div className="bg-forest text-cream/70">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2 text-[11px] tracking-wide lg:px-8">
          <span className="truncate">General Santos City · Christ-centered K–12 education</span>
          <div className="hidden items-center gap-4 sm:flex">
            <a className="transition-colors hover:text-cream" href="tel:+63835520000">(083) 552-0000</a>
            <span aria-hidden="true">·</span>
            <a className="transition-colors hover:text-cream" href="mailto:info@hopechristianschool.edu.ph">info@hopechristianschool.edu.ph</a>
          </div>
          <a className="sm:hidden" href="tel:+63835520000">Call the office</a>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-cream/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4 lg:px-8">
          <a href="#main" className="flex items-center gap-3 text-forest" aria-label="Hope Christian School home">
            <Mark className="h-9 w-9 flex-none" />
            <span className="leading-tight">
              <span className="block font-serif text-lg font-medium tracking-tight">Hope Christian School</span>
              <span className="block text-[10px] uppercase tracking-[0.2em] text-muted">General Santos City</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="text-sm text-muted transition-colors hover:text-forest">
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#admissions" className="hidden text-sm font-medium text-forest underline decoration-forest/30 underline-offset-8 transition-colors hover:decoration-forest md:inline-block">
            Enrollment inquiry
          </a>

          <details className="menu relative md:hidden">
            <summary className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-full border border-forest/20 text-forest">
              <span className="sr-only">Open menu</span>
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <div className="absolute right-0 top-12 w-60 border border-line bg-paper p-5 shadow-soft">
              <nav className="flex flex-col gap-4" aria-label="Mobile">
                {nav.map((item) => (
                  <a key={item.href} href={item.href} className="text-sm text-muted transition-colors hover:text-forest">
                    {item.label}
                  </a>
                ))}
              </nav>
              <a href="#admissions" className="mt-5 block border-t border-line pt-4 text-sm font-medium text-forest">
                Ask about enrollment
              </a>
            </div>
          </details>
        </div>
      </header>

      <main id="main">
        <section className="relative overflow-hidden border-b border-line">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:py-28 lg:grid-cols-12 lg:px-8 lg:py-32">
            <div className="lg:col-span-7">
              <SectionLabel>A K–12 Christian school in General Santos City</SectionLabel>
              <h1 className="mt-7 max-w-4xl font-serif text-[clamp(3rem,7vw,5.75rem)] font-medium leading-[0.94] tracking-[-0.045em] text-forest text-balance">
                A steady place to grow.
              </h1>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
                Hope Christian School forms students in faith, character, and sound learning — with teachers who know each child by name.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-9 gap-y-5">
                <ArrowLink href="#admissions">Ask about enrollment</ArrowLink>
                <a href="#about" className="text-sm font-medium text-forest underline decoration-forest/25 underline-offset-8 transition-colors hover:decoration-forest">
                  Discover Hope
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 lg:pl-8">
              <div className="border-t-2 border-forest pt-6">
                <div className="flex items-start justify-between gap-6">
                  <div className="flex h-16 w-16 items-center justify-center border border-forest/20 bg-paper text-forest">
                    <Mark className="h-10 w-10" />
                  </div>
                  <p className="text-right text-[11px] uppercase leading-relaxed tracking-[0.2em] text-muted">
                    Admissions office
                    <br />
                    SY 2026–2027
                  </p>
                </div>

                <h2 className="mt-8 font-serif text-3xl font-medium leading-tight tracking-tight text-forest">
                  Enrollment inquiries are open.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  We are accepting inquiries for Preschool through Senior High School. Campus visits are arranged with the school office.
                </p>

                <dl className="mt-8 divide-y divide-line border-y border-line text-sm">
                  <div className="flex justify-between gap-6 py-4">
                    <dt className="text-muted">Programs</dt>
                    <dd className="text-right font-medium text-forest">Preschool · Grade 12</dd>
                  </div>
                  <div className="flex justify-between gap-6 py-4">
                    <dt className="text-muted">Office hours</dt>
                    <dd className="text-right font-medium text-forest">Mon–Fri, 8:00 AM–4:00 PM</dd>
                  </div>
                  <div className="flex justify-between gap-6 py-4">
                    <dt className="text-muted">Location</dt>
                    <dd className="text-right font-medium text-forest">General Santos City</dd>
                  </div>
                </dl>

                <a href="#admissions" className="group mt-7 inline-flex items-center gap-2 text-sm font-medium text-forest transition-colors hover:text-moss">
                  Request information
                  <span className="transition-transform duration-200 ease-out group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="border-b border-line bg-paper">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:px-8 lg:py-32">
            <div className="lg:col-span-3">
              <SectionLabel>01 / About Hope</SectionLabel>
            </div>
            <div className="lg:col-span-9">
              <h2 className="max-w-4xl font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-forest text-balance sm:text-5xl lg:text-6xl">
                A school built around the belief that every child is known, taught well, and guided toward a life of faith.
              </h2>
              <div className="mt-12 grid gap-10 md:grid-cols-3">
                {principles.map((principle) => (
                  <div key={principle.title} className="border-t border-forest/25 pt-5">
                    <h3 className="font-serif text-xl font-medium tracking-tight text-forest">{principle.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">{principle.desc}</p>
                  </div>
                ))}
              </div>
              <p className="mt-12 font-serif text-2xl italic leading-snug text-forest/80">
                “Train up a child in the way he should go.” <span className="text-muted">Proverbs 22:6</span>
              </p>
            </div>
          </div>
        </section>

        <section id="programs" className="border-b border-line">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:px-8 lg:py-32">
            <div className="lg:col-span-4">
              <SectionLabel>02 / Programs</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-forest text-balance sm:text-5xl">
                One community, four stages.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                Each stage meets a different season of childhood, while keeping the same steady community around the student.
              </p>
            </div>
            <div className="lg:col-span-8">
              <ol className="border-t border-line">
                {programs.map((program, index) => (
                  <li key={program.name} className="grid gap-3 border-b border-line py-7 sm:grid-cols-12 sm:items-baseline sm:gap-6">
                    <span className="font-serif text-2xl text-gold sm:col-span-2">0{index + 1}</span>
                    <div className="sm:col-span-5">
                      <h3 className="font-serif text-2xl font-medium tracking-tight text-forest">{program.name}</h3>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-muted">{program.grades}</p>
                    </div>
                    <p className="max-w-md text-sm leading-relaxed text-muted sm:col-span-5">{program.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="life" className="border-b border-forest/40 bg-forest text-cream">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 py-24 lg:grid-cols-12 lg:px-8 lg:py-32">
            <div className="lg:col-span-4">
              <SectionLabel className="text-gold">03 / School life</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-balance sm:text-5xl">
                Faith, work, and friendship in the same day.
              </h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-3 lg:col-span-8">
              {culture.map((item) => (
                <div key={item.title} className="border-t border-cream/25 pt-6">
                  <h3 className="font-serif text-xl font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="admissions" className="bg-paper">
          <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 lg:grid-cols-12 lg:px-8 lg:py-32">
            <div className="lg:col-span-5">
              <SectionLabel>04 / Admissions</SectionLabel>
              <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-[-0.035em] text-forest text-balance sm:text-5xl">
                Let’s talk about your child.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
                Tell us where you are in the decision. We will help you find the right program and explain what comes next.
              </p>

              <ol className="mt-12 divide-y divide-line border-y border-line">
                {steps.map((step) => (
                  <li key={step.n} className="flex gap-5 py-5">
                    <span className="pt-0.5 font-serif text-lg text-gold">{step.n}</span>
                    <div>
                      <h3 className="font-serif text-lg font-medium text-forest">{step.title}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-10 text-sm text-muted">
                <p className="font-medium text-forest">School office</p>
                <p className="mt-3">
                  <a className="transition-colors hover:text-forest" href="tel:+63835520000">(083) 552-0000</a>
                </p>
                <p className="mt-1">
                  <a className="transition-colors hover:text-forest" href="mailto:info@hopechristianschool.edu.ph">info@hopechristianschool.edu.ph</a>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-line bg-cream px-6 py-8 sm:px-10 sm:py-10">
                <h3 className="font-serif text-3xl font-medium tracking-tight text-forest">Request enrollment information</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Share a few details and the school office will get back to you.
                </p>

                <form className="mt-8 space-y-6" action="https://formspree.io/f/your-form-id" method="POST">
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="label">Parent or guardian name</span>
                      <input name="name" required className="field" placeholder="Full name" autoComplete="name" />
                    </label>
                    <label className="block">
                      <span className="label">Phone number</span>
                      <input name="phone" required className="field" placeholder="09XX XXX XXXX" autoComplete="tel" />
                    </label>
                  </div>
                  <div className="grid gap-6 sm:grid-cols-2">
                    <label className="block">
                      <span className="label">Email address</span>
                      <input type="email" name="email" required className="field" placeholder="you@example.com" autoComplete="email" />
                    </label>
                    <label className="block">
                      <span className="label">Program of interest</span>
                      <select name="program" className="field" defaultValue="" required>
                        <option value="" disabled>Select a program</option>
                        <option>Preschool</option>
                        <option>Elementary</option>
                        <option>Junior High School</option>
                        <option>Senior High School</option>
                      </select>
                    </label>
                  </div>
                  <label className="block">
                    <span className="label">Learner’s age or grade</span>
                    <input name="level" className="field" placeholder="e.g. Grade 4" />
                  </label>
                  <label className="block">
                    <span className="label">Message <span className="font-normal text-muted">(optional)</span></span>
                    <textarea name="message" rows={4} className="field resize-y" placeholder="Questions, preferred visit time, or anything we should know." />
                  </label>
                  <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="max-w-[280px] text-xs leading-relaxed text-muted">
                      By submitting, you agree to be contacted by the school office.
                    </p>
                    <button type="submit" className="submit-button w-full sm:w-auto">
                      Send inquiry
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-cream">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 text-forest">
              <Mark className="h-9 w-9 flex-none" />
              <span className="font-serif text-lg font-medium tracking-tight">Hope Christian School</span>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">
              Christ-centered education for families in General Santos City, from Preschool to Senior High School.
            </p>
          </div>
          <div className="lg:col-span-3">
            <SectionLabel>School</SectionLabel>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a className="transition-colors hover:text-forest" href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-3">
            <SectionLabel>Contact</SectionLabel>
            <ul className="mt-5 space-y-3 text-sm text-muted">
              <li>General Santos City, South Cotabato</li>
              <li><a className="transition-colors hover:text-forest" href="tel:+63835520000">(083) 552-0000</a></li>
              <li><a className="transition-colors hover:text-forest" href="mailto:info@hopechristianschool.edu.ph">info@hopechristianschool.edu.ph</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-line">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-5 text-xs text-muted sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <p>© {new Date().getFullYear()} General Santos Hope Christian School. All rights reserved.</p>
            <p>General Santos City, Philippines</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
