
import ResumeSection from "@/components/latex";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Rust Developer for Startups",
  description:
    "Looking for a Rust developer? I build high-performance backend systems, APIs and production-ready apps for startups.",
  alternates: { canonical: "/rust-developer" },
};

const projects = [
  {
    name: "Git Version Control System",
    url: "https://github.com/Ashiish-Agarwal/git-hub",
    text: "A Git-compatible tool written in Rust with SHA-1 hashing, Zlib compression and content-addressable object storage.",
  },
  {
    name: "Raxie",
    url: "https://github.com/Ashiish-Agarwal/raxie",
    text: "A cross-platform desktop app with a Rust and Tauri core, using 45% less memory than an Electron equivalent.",
  },{
    name: "Own database",
    url: "https://github.com/Ashiish-Agarwal/own-database",
    text: "A simple, fast, and reliable database system written in Rust.",
  }
];

export default function RustDeveloperPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold">Rust Developer for Startups</h1>
      <p className="mt-4 text-lg">
        I build fast, reliable backends, APIs and desktop tools in Rust, and pair them
        with Next.js or SvelteKit frontends.
      </p>
   <a
  href="https://mail.google.com/mail/?view=cm&fs=1&to=aviinashagarwal@gmail.com&su=Project%20Inquiry&body=Hello%2C%20I%20would%20like%20to%20discuss%20a%20project."
  target="_blank"
  rel="noopener noreferrer"
  className="mt-6 inline-block rounded bg-blue-700 px-5 py-2 text-white"
>
  Email me about your project
</a>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Rust projects</h2>
        {projects.map((p) => (
          <article key={p.name} className="mt-5">
            <h3 className="font-semibold">
              <a href={p.url} className="underline">{p.name}</a>
            </h3>
            <p>{p.text}</p>
          </article>
        ))}
      </section>

      <section className="mt-14">
        <h2 className="text-2xl font-semibold">Experience</h2>
        <p className="mt-2">
          1+ years building production web apps, including a 40% faster page load at dgfluence
          and API error rates cut by 25% at Azamth.
        </p>
        
          <ResumeSection/>
        


      </section>
    </main>
  );
}