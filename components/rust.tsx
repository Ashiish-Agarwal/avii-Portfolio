import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rust Full Stack Developer & Backend Engineer",

  description:
    "Need a Rust developer for your startup? I build reliable backend systems, REST APIs and production-ready web applications using Rust, Axum, Tokio, Next.js, SvelteKit and Tauri.",

  alternates: {
    canonical: "/",
  },
};

export const metadata2: Metadata = {
  title: "Rust Developer for Startups",
  description:
    "Looking for a Rust developer? I build high-performance backend systems, APIs and production-ready applications using Rust, Axum, Tokio and PostgreSQL.",
  alternates: {
    canonical: "/rust-developer",
  },
};

const techStack = [
  {
    title: "Rust Backend Engineering",
    description:
      "Rust, Axum, Tokio, Actix Web, Tower, Serde, SQLx, SeaORM",
    icon: "⚙️",
  },
  {
    title: "Frontend Development",
    description:
      "Next.js, React, Svelte, SvelteKit, TypeScript, Tailwind CSS",
    icon: "💻",
  },
  {
    title: "Database & Storage",
    description: "PostgreSQL, SQLite, Redis",
    icon: "🗄️",
  },
  {
    title: "Desktop Application Development",
    description:
      "Tauri, Rust, Cross-platform Desktop Applications",
    icon: "🖥️",
  },
  {
    title: "Systems & API Engineering",
    description:
      "REST APIs, Async Programming, Concurrency, Authentication, Middleware, System Integration",
    icon: "🔌",
  },
];

export default function HeroIntro() {
  return (
    <section className="relative overflow-hidden  px-5 py-24 text-gray-200 sm:px-8 ">
      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-10 h-96 w-96 rounded-full  " />
      <div className="pointer-events-none absolute -right-40 top-96 h-96 w-96 rounded-full " />

      <div className="relative mx-auto max-w-6xl">

        {/* Hero Content */}
        <div className="mb-24 max-w-4xl">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-500/20 bg-green-500/10 px-4 py-2 text-sm text-green-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            Building and shipping software
          </span>

          <h1 className="mb-8 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-7xl">
            Ahh, looking for someone who builds
            <span className="">
              {" "}reliable software?
            </span>
          </h1>

          <p className="mb-5 max-w-3xl text-lg leading-8 text-gray-400 sm:text-xl">
            Someone who can take your idea and turn it
            into a production-ready product? Then
            you're in the right place.
          </p>

          <p className="max-w-3xl text-base leading-8 text-gray-500 sm:text-lg">
            I work across the Rust ecosystem, building
            robust backend systems and full-stack
            applications designed with performance,
            reliability, and scalability in mind.
          </p>
        </div>

        {/* Technical Stack */}
        <div className="mb-24">
          <div className="mb-10">
            <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.25em] ">
              What I work with
            </span>

            <h2 className="text-3xl font-bold text-white sm:text-4xl">
              My Technical Stack<span className="">.</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.map((tech) => (
              <div
                key={tech.title}
                className="group rounded-2xl border border-white/10  p-7 transition-all duration-300   "
              >
                <div className="mb-5 text-3xl">
                  {tech.icon}
                </div>

                <h3 className="mb-4 text-lg font-semibold text-white transition-colors ">
                  {tech.title}
                </h3>

                <p className="text-sm leading-7 text-gray-400">
                  {tech.description}
                </p>
              </div>
            ))}
          </div>
        </div>

      

      

          <p className="mx-auto mb-9 max-w-xl text-gray-400">
            Have a startup idea, a product to build,
            or an engineering challenge? Let's talk.
          </p>

         
        </div>

        
    </section>
  );
}
