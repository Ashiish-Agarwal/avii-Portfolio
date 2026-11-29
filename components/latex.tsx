// components/ResumeSection.tsx
// Server component (no "use client"): all text is in the HTML, so Google can read it.
// Requires Tailwind. Optional: put your PDF at /public/resume.pdf for the download button.

import { domain, github } from "@/lib/utils";
import { Newsreader, Inter } from "next/font/google";
import type { ReactNode } from "react";

const serif = Newsreader({ subsets: ["latin"], display: "swap" });
const sans = Inter({ subsets: ["latin"], display: "swap" });

/* ---------------------------- DATA ---------------------------- */

const profile = {
  name: "Ashish Agarwal",
  title: "devloper who built production and reliable app ",
  tagline: "React.js, Next.js, TypeScript, performance engineering and Core Web Vitals , rust , axum , exterme crazy dev",
  phone: "+91-6367395312",
  email: "aviinashagarwal@gmail.com",
  portfolio: domain,
  github: github,
  summary:
    "Frontend developer with 1+ years shipping production React.js, Next.js and TypeScript applications. Cut page load times by **40%** and API error rates by **25%**. Focused on Core Web Vitals, cross-browser performance, and lightweight native tools built with Tauri and Rust.",
};

const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Rust", "JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3"] },
  { group: "Frontend", items: ["React.js", "Next.js", "Svelte", "Tailwind CSS", "Framer Motion"] },
  { group: "State and data", items: ["TanStack Query", "Zustand", "Context API"] },
  {
    group: "Performance",
    items: ["SSR", "SSG", "ISR", "Server Actions", "Code splitting", "Lazy loading", "Core Web Vitals"],
  },
  { group: "Architecture", items: ["Tauri desktop apps", "REST APIs", "Postman", "Swagger", "WCAG"] },
  { group: "Backend", items: ["Node.js", "MongoDB", "SQL", "Drizzle ORM", "Prisma"] },
];

const experience = [
  {
    role: "Frontend Developer",
    company: "Azamth (SaaS platform)",
    place: "Remote",
    start: "2026-01",
    end: "Present",
    range: "Jan 2026 to Present",
    points: [
      "Built **8+** high-performance UI components with React.js, Next.js and Tailwind CSS, improving layout stability and cross-browser compatibility across Agile sprints.",
      "Cut redundant network requests and improved responsiveness for **500+ concurrent users** by optimizing data fetching with TanStack Query and state with Zustand.",
      "Reduced client-side API error rates by **25%** through contract testing in Postman against Prisma-managed MySQL schemas.",
      "Accelerated team deployment cycles by setting up AWS EC2 staging environments, security groups and environment variables.",
    ],
  },
  {
    role: "Frontend Developer",
    company: "dgfluence (digital marketing agency)",
    place: "Bhilwara, Rajasthan",
    start: "2024-01",
    end: "2024-10",
    range: "Jan 2024 to Oct 2024",
    points: [
      "Reduced average page load times by **40%** and improved Core Web Vitals by building Next.js and TypeScript apps with server-side rendering.",
      "Boosted engagement on high-traffic landing pages with **60fps** Framer Motion animations and no impact on load speed.",
      "Cut frontend API integration turnaround by **30%** using Swagger documentation and automated Postman test suites.",
      "Removed environment mismatch bugs and shortened onboarding with a Docker-based local development workflow.",
    ],
  },
];

const projects = [
  {
    name: "Git Version Control System",
    url: "https://github.com/Ashiish-Agarwal/git-hub",
    year: "2026",
    stack: "Rust, SHA-1, Zlib, File I/O, CLI",
    points: [
      "Built a Git-compatible version control system in **Rust** with repository init, blob hashing, object inspection and tree creation.",
      "Implemented Git's **content-addressable object storage** with SHA-1 hashing and Zlib compression in the .git/objects directory.",
      "Designed reusable abstractions for reading, hashing, compressing and saving Git objects, with recursive tree construction.",
    ],
  },
  {
    name: "Commit Copilot",
    url: "https://commit-copilot-nextjs-fullstack-qms.vercel.app/",
    year: "2026",
    stack: "Next.js, TypeScript, GitHub API, Node.js, AI",
    points: [
      "Cut manual commit workflows by **70%** with an AI tool that reads staged git diffs and streams conventional commit messages.",
      "Lowered client-side memory usage by **20%** using GitHub OAuth and Next.js Server Actions for auth and live diff streaming.",
      "Reached a **98% user satisfaction** rating with a responsive UI that streams text with zero layout shift.",
    ],
  },
  {
    name: "Raxie",
    url: "https://github.com/Ashiish-Agarwal/raxie",
    year: "2026",
    stack: "Rust, Tauri, React, Svelte, TypeScript",
    points: [
      "Reduced memory footprint by **45%** compared with Electron using a Rust and Tauri core (sub-5MB binary).",
      "Built a responsive Svelte interface for desktop interactions, background processes and automation workflows.",
      "Wrote a Rust process execution engine with custom shell commands, per-project working directories and live terminal output.",
    ],
  },
  {
    name: "Laxybio",
    url: "https://laxybio.vercel.app",
    year: "2025",
    stack: "Next.js, TypeScript, Nginx, Linux",
    points: [
      "Launched a production bio-link platform for **50+ users** with sub-second loads using Next.js SSR and Server Actions.",
      "Optimized metadata and structured data so pages are discoverable in search engines.",
    ],
  },
];

const education = [
  "Advanced Linux Systems Administration, verified technical coursework (2024)",
  "ISRO Technical Hackathon certificate, Indian Space Research Organisation (2024)",
  "Cybersecurity Fundamentals certificate, Mastercard / Forage (2024)",
];

/* --------------------------- HELPERS --------------------------- */

// Turns "Cut load times by **40%**" into text with <strong> around 40%.
function rich(text: string): ReactNode {
  return text.split("**").map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} className="font-semibold text-slate-900">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

function plain(text: string) {
  return text.replaceAll("**", "");
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  description: plain(profile.summary),
  email: `mailto:${profile.email}`,
  url: profile.portfolio,
  sameAs: [profile.github],
  knowsAbout: skills.flatMap((s) => s.items),
  hasOccupation: experience.map((e) => ({
    "@type": "Occupation",
    name: e.role,
    description: plain(e.points[0]),
  })),
};

/* -------------------------- COMPONENT -------------------------- */

export default function ResumeSection() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className={`${sans.className} w-full bg-gray-950 px-4 py-16 print:bg-white print:p-0`}
    >
      {/* Structured data for search engines */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-5xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <h2 className="text-lg font-medium text-gray-300">Resume</h2>
          <a
            href="/resume.pdf"
            download="Ashish_Agarwal_Resume.pdf"
            className="rounded-md bg-white px-4 py-2 text-sm font-medium text-slate-900 transition hover:bg-gray-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            Download PDF
          </a>
        </div>

        {/* The paper sheet */}
        <article
          itemScope
          itemType="https://schema.org/Person"
          className="overflow-hidden rounded-xl bg-[#f8f9fb] text-slate-700 shadow-2xl shadow-black/40 print:rounded-none print:shadow-none"
        >
          {/* Header band */}
          <header className="border-b-4 border-red-900 bg-white px-6 pb-7 pt-9 sm:px-12">
            <h1
              id="resume-heading"
              itemProp="name"
              className={`${serif.className} text-5xl font-semibold tracking-tight text-slate-900 sm:text-6xl`}
            >
              {profile.name}
            </h1>
            <p itemProp="jobTitle" className="mt-2 text-lg font-medium text-red-900">
              {profile.title}
            </p>
            <p className="mt-1 text-sm text-slate-500">{profile.tagline}</p>

            <address className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm not-italic">
              <a href={`tel:${profile.phone.replace(/-/g, "")}`} itemProp="telephone" className="hover:text-red-900">
                {profile.phone}
              </a>
              <a href={`mailto:${profile.email}`} itemProp="email" className="hover:text-red-900">
                {profile.email}
              </a>
              <a href={profile.portfolio} itemProp="url" rel="me" className="hover:text-red-900">
                Portfolio
              </a>
              <a href={profile.github} itemProp="sameAs" rel="me noopener" className="hover:text-red-900">
                github.com/Ashiish-Agarwal
              </a>
            </address>
          </header>

          <div className="grid gap-10 px-6 py-9 sm:px-12 lg:grid-cols-[1fr_17rem]">
            {/* ---------- MAIN COLUMN ---------- */}
            <div className="space-y-10">
              <section aria-labelledby="summary-h">
                <h2 id="summary-h" className={`${serif.className} text-2xl font-semibold text-slate-900`}>
                  Summary
                </h2>
                <p itemProp="description" className="mt-2 max-w-prose leading-relaxed">
                  {rich(profile.summary)}
                </p>
              </section>

              <section aria-labelledby="exp-h">
                <h2 id="exp-h" className={`${serif.className} text-2xl font-semibold text-slate-900`}>
                  Work experience
                </h2>

                {/* A real timeline: the jobs are in order */}
                <ol className="mt-4 space-y-8 border-l-2 border-slate-300 pl-6">
                  {experience.map((job) => (
                    <li key={job.start} className="relative break-inside-avoid">
                      <span
                        aria-hidden
                        className="absolute -left-[33px] top-1.5 h-3 w-3 rounded-full border-2 border-blue-700 bg-[#f8f9fb]"
                      />
                      <h3 className="text-base font-semibold text-slate-900">
                        {job.role}, {job.company}
                      </h3>
                      <p className="text-sm text-slate-500">
                        <time dateTime={job.start}>{job.range.split(" to ")[0]}</time>
                        {" to "}
                        {job.end === "Present" ? "Present" : <time dateTime={job.end}>{job.range.split(" to ")[1]}</time>}
                        {" · "}
                        {job.place}
                      </p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-blue-700">
                        {job.points.map((p, i) => (
                          <li key={i} className="leading-relaxed">
                            {rich(p)}
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="proj-h">
                <h2 id="proj-h" className={`${serif.className} text-2xl font-semibold text-slate-900`}>
                  Projects
                </h2>
                <div className="mt-4 space-y-6">
                  {projects.map((proj) => (
                    <article key={proj.name} className="break-inside-avoid">
                      <h3 className="flex flex-wrap items-baseline justify-between gap-x-3">
                        <a
                          href={proj.url}
                          target="_blank"
                          rel="noopener"
                          className="text-base font-semibold text-slate-900 underline decoration-blue-700 decoration-2 underline-offset-4 hover:text-blue-700"
                        >
                          {proj.name}
                        </a>
                        <span className="text-sm text-slate-500">{proj.year}</span>
                      </h3>
                      <p className="text-sm italic text-slate-500">{proj.stack}</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-5 marker:text-blue-700">
                        {proj.points.map((p, i) => (
                          <li key={i} className="leading-relaxed">
                            {rich(p)}
                          </li>
                        ))}
                      </ul>
                    </article>
                  ))}
                </div>
              </section>
            </div>

            {/* ---------- SIDEBAR ---------- */}
            <aside className="space-y-9 lg:border-l lg:border-slate-200 lg:pl-8">
              <section aria-labelledby="skills-h">
                <h2 id="skills-h" className={`${serif.className} text-2xl font-semibold text-slate-900`}>
                  Technical skills
                </h2>
                <dl className="mt-3 space-y-4">
                  {skills.map((s) => (
                    <div key={s.group}>
                      <dt className="text-sm font-semibold text-slate-900">{s.group}</dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {s.items.map((item) => (
                          <span
                            key={item}
                            className="rounded border border-slate-300 bg-white px-2 py-0.5 text-xs text-slate-700"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>

              <section aria-labelledby="edu-h">
                <h2 id="edu-h" className={`${serif.className} text-2xl font-semibold text-slate-900`}>
                  Education and certifications
                </h2>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed">
                  {education.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </section>
            </aside>
          </div>
        </article>
      </div>
    </section>
  );
}