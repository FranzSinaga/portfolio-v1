import type { NextPage } from "next";
import Head from "next/head";
import AnimatedBgHero from "../components/Hero/AnimatedBgHero";
import ProjectCards from "../components/Cards/ProjectCards";
import Timeline from "../components/Timeline/Timeline";

import BlurFade from "../components/ui/blur-fade";

const STACK = [
  "React",
  "Vue",
  "TypeScript",
  "Tailwind CSS",
  "Go",
  "Figma",
  "VS Code",
  "Claude Code",
  "Notion",
  "Git",
  "Vercel",
  "Discord",
];

const PROJECTS = [
  {
    title: "INAPROC e-Katalog",
    detail:
      "INAPROC e-Katalog, Indonesia's government procurement platform, where I build the payments domain with my team at GovTech Procurement, from Virtual Account, QRIS and credit card flows to vendor billing, in a large Next.js monorepo",
    tech: ["Next.js", "React", "TypeScript", "GraphQL", "Turborepo", "Vitest"],
  },
  {
    title: "POLARIS by MSIG Life",
    detail:
      "POLARIS, the core web application of MSIG Life Insurance Indonesia, built with my team at MSIG with a focus on performance, scalable Zustand state management and reusable components",
    tech: ["React", "TypeScript", "Tailwind CSS", "shadcn/ui", "Zustand"],
  },
  {
    title: "Payload Headless CMS",
    detail:
      "Fully customized, self-hosted Payload 3 headless CMS that serves content for multiple independent sites, with a customized admin panel, Lexical rich-text blocks, and Postgres migrations",
    tech: ["Payload CMS", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    title: "DevTools Web",
    detail:
      "Collection of developer tools in one app, from UUID, QR and password generators to JWT, Base64 and URL encoders, a JSON formatter and converters, all running entirely in the browser",
    tech: ["SvelteKit", "Svelte 5", "Tailwind CSS", "shadcn-svelte"],
  },
  {
    title: "Portfolio V2",
    detail:
      "Portfolio website version 2 built with Next.js and Tailwind CSS, animated with anime.js, with a blog powered by Payload CMS",
    tech: ["Next.js", "Tailwind CSS", "anime.js", "Payload CMS"],
  },
  {
    title: "Web Portfolio",
    detail:
      "Building high performance and great user experience portofolio for client using shadcn/ui and Magic UI components",
    tech: ["Remix", "Tailwind CSS"],
  },
  {
    title: "Portfolio V1",
    detail:
      "Portfolio website version 1 was created using Next.js and Flowbite UI components",
    tech: ["Next.js", "Tailwind CSS"],
  },
];

const SOCIALS = [
  { label: "GitHub", href: "https://github.com/FranzSinaga" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/franzsng/" },
  { label: "Email", href: "mailto:sinagafranz12@gmail.com" },
];

const linkProps = (href: string) =>
  href.startsWith("mailto:") ? {} : { target: "_blank", rel: "noreferrer" };

const Home: NextPage = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Head>
        <title>Franz Sinaga</title>
        <link rel="icon" href="/franz.ico" />

        <meta name="title" content="Franz Sinaga" />
        <meta
          name="description"
          content="Franz Sinaga is a software engineer in Indonesia with over 5 years of experience building scalable web applications with React, Next.js, Vue and TypeScript."
        />
      </Head>

      <AnimatedBgHero>
        <BlurFade inView>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
            I build frontend interfaces that hold up under real use.
          </h1>
        </BlurFade>
        <BlurFade inView delay={0.1}>
          <p className="mt-6 max-w-lg font-display text-lg italic leading-relaxed text-ink2">
            Based in Jakarta, currently building the payments domain of
            INAPROC e-Katalog at GovTech Procurement.
          </p>
        </BlurFade>
        <BlurFade inView delay={0.2}>
          <div className="mt-8 flex items-center gap-6">
            {SOCIALS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                {...linkProps(href)}
                className="text-sm text-ink underline decoration-rule2 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              >
                {label}
              </a>
            ))}
          </div>
        </BlurFade>
      </AnimatedBgHero>

      <section id="about" className="border-b border-rule">
        <div className="container mx-auto px-4 py-20 md:px-8 md:py-28">
          <div className="head-margin">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              01 — About.
            </p>
            <div>
              <BlurFade inView>
                <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  About
                </h2>
              </BlurFade>
              <BlurFade inView delay={0.1}>
                <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-ink2">
                  <p className="drop-cap">
                    I&apos;m a Software Engineer based in Indonesia with over 5
                    years of experience building scalable, high-performance web
                    applications with React, Next.js, Vue.js, and TypeScript,
                    with a strong focus on clean architecture, maintainability,
                    and user experience.
                  </p>
                  <p>
                    Currently, I work on Indonesia&apos;s national government
                    procurement platform. Previously, I built enterprise-grade
                    applications at one of the leading insurance companies in
                    Indonesia and contributed to digital products at one of the
                    largest banks in Indonesia.
                  </p>
                  <p>
                    I enjoy turning complex business requirements into reliable
                    and intuitive software, while continuously exploring modern
                    technologies, software architecture, performance
                    optimization, and developer experience.
                  </p>
                </div>
              </BlurFade>
              <BlurFade inView delay={0.2}>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {STACK.map((item) => (
                    <li
                      key={item}
                      className="rounded border border-rule px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="border-b border-rule">
        <div className="container mx-auto px-4 py-20 md:px-8 md:py-28">
          <div className="head-margin">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              02 — Work.
            </p>
            <div>
              <BlurFade inView>
                <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  Projects
                </h2>
              </BlurFade>
              <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {PROJECTS.map((project, index) => (
                  <BlurFade key={project.title} inView delay={0.1 + index * 0.1}>
                    <ProjectCards index={index + 1} {...project} />
                  </BlurFade>
                ))}
              </div>
              <BlurFade inView delay={0.4}>
                <a
                  href="https://github.com/FranzSinaga?tab=repositories"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-12 inline-flex items-center gap-1.5 text-sm font-medium text-ink underline decoration-rule2 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                >
                  All projects on GitHub
                  <span aria-hidden="true">→</span>
                </a>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="border-b border-rule">
        <div className="container mx-auto px-4 py-20 md:px-8 md:py-28">
          <div className="head-margin">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              03 — Experience.
            </p>
            <div>
              <BlurFade inView>
                <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  Where I&apos;ve worked
                </h2>
              </BlurFade>
              <div className="mt-10">
                <Timeline />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="container mx-auto px-4 py-20 md:px-8 md:py-28">
          <div className="head-margin">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-muted">
              04 — Contact.
            </p>
            <div>
              <BlurFade inView>
                <h2 className="font-display text-3xl font-semibold text-ink md:text-4xl">
                  Get in touch
                </h2>
              </BlurFade>
              <BlurFade inView delay={0.1}>
                <p className="mt-4 max-w-md text-base leading-relaxed text-ink2">
                  Whether you have a question or just want to say hi, feel
                  free to reach out.
                </p>
              </BlurFade>
              <BlurFade inView delay={0.2}>
                <a
                  href="mailto:sinagafranz12@gmail.com"
                  className="mt-6 inline-flex items-center gap-1.5 font-mono text-lg text-ink underline decoration-rule2 decoration-1 underline-offset-4 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                >
                  sinagafranz12@gmail.com
                  <span aria-hidden="true">→</span>
                </a>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-rule">
        <div className="container mx-auto px-4 py-8 md:px-8">
          <p className="max-w-3xl font-mono text-xs leading-relaxed text-muted">
            Franz Sinaga — Software Engineer, Jakarta, Indonesia.{" "}
            {SOCIALS.map(({ label, href }, index) => (
              <span key={label}>
                <a
                  href={href}
                  {...linkProps(href)}
                  className="text-ink2 underline decoration-rule2 decoration-1 underline-offset-2 transition-colors duration-200 hover:text-accent hover:decoration-accent"
                >
                  {label}
                </a>
                {index < SOCIALS.length - 1 ? " · " : ". "}
              </span>
            ))}
            © 2026 Franz Aditya Natanael Sinaga.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
