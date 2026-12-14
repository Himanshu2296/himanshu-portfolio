import Background from "@/components/layout/Background";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

const skills = [
  "Python",
  "Machine Learning",
  "Generative AI",
  "Computer Vision",
  "LLMs",
  "AI Automation",
  "Next.js",
  "TypeScript",
];

const projects = [
  {
    number: "01",
    title: "AI Assistant",
    description:
      "A conversational assistant designed to understand requests, retrieve context, and help automate everyday tasks.",
    tags: ["LLMs", "Python", "Automation"],
  },
  {
    number: "02",
    title: "Vision Analytics",
    description:
      "A computer vision project for detecting objects and extracting useful information from live video streams.",
    tags: ["YOLO", "OpenCV", "Computer Vision"],
  },
  {
    number: "03",
    title: "Local AI Workflow",
    description:
      "A private, local-first workflow for experimenting with language models and building intelligent tools.",
    tags: ["Local LLMs", "Python", "AI Agents"],
  },
];

const posts = [
  {
    date: "May 2026",
    title: "Building useful AI products starts with the right problem",
    excerpt:
      "Why understanding the user and narrowing the scope matters more than adding every possible AI feature.",
  },
  {
    date: "April 2026",
    title: "Lessons from running language models locally",
    excerpt:
      "A practical look at privacy, performance, and the trade-offs of local-first AI development.",
  },
];

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2.8a9.4 9.4 0 0 0-3 18.3c.47.09.64-.2.64-.45v-1.8c-2.62.57-3.17-1.11-3.17-1.11-.43-1.09-1.05-1.38-1.05-1.38-.86-.59.06-.58.06-.58.95.07 1.45.98 1.45.98.84 1.45 2.21 1.03 2.75.79.09-.61.33-1.03.6-1.27-2.09-.24-4.29-1.05-4.29-4.66 0-1.03.37-1.87.97-2.53-.1-.24-.42-1.2.09-2.5 0 0 .79-.25 2.59.97A9 9 0 0 1 12 7.3c.8 0 1.6.11 2.35.32 1.8-1.22 2.59-.97 2.59-.97.51 1.3.19 2.26.09 2.5.61.66.97 1.5.97 2.53 0 3.62-2.2 4.42-4.3 4.66.34.29.64.86.64 1.73v2.57c0 .25.17.55.65.45A9.4 9.4 0 0 0 12 2.8Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M6.4 8.2H3.2V21h3.2V8.2ZM4.8 3A1.87 1.87 0 1 0 4.8 6.74 1.87 1.87 0 0 0 4.8 3ZM21 13.65c0-3.87-2.07-5.67-4.82-5.67a4.17 4.17 0 0 0-3.78 2.08V8.2H9.2V21h3.2v-6.33c0-1.67.32-3.29 2.39-3.29 2.04 0 2.07 1.91 2.07 3.4V21H20.06v-7.35h.94Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <path d="M3.5 5.5h17v13h-17zM4 6l8 7 8-7" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <Background />

      <main className="relative z-10">
        <header className="container-custom flex flex-wrap items-center justify-between gap-5 py-7">
          <a
            className="font-heading text-2xl font-bold"
            href="#top"
            aria-label="Himanshu Jaiswal, back to top"
          >
            HJ<span className="text-primary">.</span>
          </a>
          <nav
            className="order-3 flex w-full flex-wrap justify-center gap-5 text-xs font-semibold text-muted md:order-none md:w-auto md:gap-8"
            aria-label="Main navigation"
          >
            <a className="transition-colors hover:text-primary" href="#about">
              About
            </a>
            <a className="transition-colors hover:text-primary" href="#projects">
              Projects
            </a>
            <a className="transition-colors hover:text-primary" href="#resume">
              Resume
            </a>
            <a className="transition-colors hover:text-primary" href="#blog">
              Blog
            </a>
          </nav>
          <a
            className="inline-flex items-center gap-2 text-xs font-bold text-primary"
            href="#contact"
          >
            Let&apos;s talk
            <ArrowIcon />
          </a>
        </header>

        <section
          id="top"
          className="container-custom flex min-h-[82svh] flex-col justify-center py-20"
        >
          <div className="max-w-5xl animate-fade-up">
            <div className="mb-7 flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="section-label">Available for opportunities</span>
            </div>
            <h1 className="font-heading text-[clamp(3.8rem,10vw,9.2rem)] leading-[0.86] font-bold tracking-[-0.07em]">
              <span className="gradient-text">HIMANSHU</span>
              <br />
              <span className="accent-gradient">JAISWAL.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-muted md:text-xl">
              {profile.tagline} I build thoughtful AI tools and intelligent
              systems with a focus on practical impact.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-black transition-all hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,229,255,0.3)]"
                href="#projects"
              >
                Explore my work
                <ArrowIcon />
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition-all hover:-translate-y-1 hover:border-primary/50"
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="container-custom section-padding">
          <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
            <SectionHeading
              number="01"
              label="About"
              title="Curious by nature."
              description="I enjoy turning complex ideas into clear, useful software."
            />
            <div className="glass-card p-8 md:p-10">
              <p className="text-xl leading-relaxed text-slate-200">
                {profile.description}
              </p>
              <p className="mt-5 text-base text-muted">
                My work sits at the intersection of machine learning,
                generative AI, and thoughtful product design. I care about
                building systems that are useful, understandable, and reliable.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-slate-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="container-custom section-padding">
          <SectionHeading
            number="02"
            label="Selected work"
            title="Projects built to learn and solve."
            description="A selection of practical experiments and applications across AI, vision, and automation."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                className="glass-card group flex min-h-[360px] flex-col p-8"
                key={project.title}
              >
                <div className="mb-14 flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">
                    / {project.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-primary opacity-60 transition-all group-hover:scale-150 group-hover:opacity-100" />
                </div>
                <h3 className="font-heading text-2xl">{project.title}</h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {project.description}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.65rem] text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <a
            className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-primary"
            href={profile.social.github}
            target="_blank"
            rel="noreferrer"
          >
            View all work on GitHub
            <ArrowIcon />
          </a>
        </section>

        <section id="resume" className="container-custom section-padding">
          <div className="grid gap-14 lg:grid-cols-[0.75fr_1.25fr]">
            <SectionHeading
              number="03"
              label="Resume"
              title="Learning, building, improving."
              description="A snapshot of my education and current direction."
            />
            <div className="space-y-5">
              <article className="glass-card p-7 md:p-9">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <p className="section-label">Current focus</p>
                    <h3 className="mt-3 font-heading text-2xl">
                      AI &amp; ML Development
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-primary">
                    2026 - Present
                  </span>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted">
                  Building hands-on projects across generative AI, computer
                  vision, local language models, and intelligent automation.
                </p>
              </article>

              <article className="glass-card p-7 md:p-9">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <p className="section-label">Education</p>
                    <h3 className="mt-3 font-heading text-2xl">
                      {profile.education.degree}
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-primary">
                    {profile.education.year}
                  </span>
                </div>
                <p className="mt-3 font-semibold text-slate-300">
                  {profile.education.branch}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {profile.education.institution}
                </p>
              </article>

              <a
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
                href={`mailto:${profile.social.email.trim()}?subject=Resume%20request`}
              >
                Request full resume
                <ArrowIcon />
              </a>
            </div>
          </div>
        </section>

        <section className="container-custom section-padding">
          <SectionHeading
            number="04"
            label="Testimonials"
            title="Kind words from collaborators."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <blockquote className="glass-card p-8 md:p-10">
              <span className="font-heading text-5xl text-primary">&ldquo;</span>
              <p className="mt-5 text-lg leading-8 text-slate-200">
                Himanshu brings curiosity, focus, and a clear problem-solving
                mindset to every project he takes on.
              </p>
              <footer className="mt-8 border-t border-white/10 pt-5">
                <strong className="text-sm">Project Collaborator</strong>
                <span className="mt-1 block text-xs text-muted">
                  AI &amp; ML Project
                </span>
              </footer>
            </blockquote>
            <blockquote className="glass-card p-8 md:p-10">
              <span className="font-heading text-5xl text-primary">&ldquo;</span>
              <p className="mt-5 text-lg leading-8 text-slate-200">
                A thoughtful learner who is always willing to experiment,
                improve, and make complex ideas easier to understand.
              </p>
              <footer className="mt-8 border-t border-white/10 pt-5">
                <strong className="text-sm">Peer Reviewer</strong>
                <span className="mt-1 block text-xs text-muted">
                  Development Community
                </span>
              </footer>
            </blockquote>
          </div>
        </section>

        <section id="blog" className="container-custom section-padding">
          <SectionHeading
            number="05"
            label="Journal"
            title="Notes on AI, code, and learning."
            description="Short reflections from my work and ongoing exploration."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {posts.map((post, index) => (
              <article className="glass-card p-8" key={post.title}>
                <div className="mb-10 flex items-center justify-between">
                  <span className="font-mono text-xs text-primary">
                    / 0{index + 1}
                  </span>
                  <span className="text-xs text-muted">{post.date}</span>
                </div>
                <h3 className="font-heading text-2xl leading-tight">
                  {post.title}
                </h3>
                <p className="mt-4 text-sm leading-7 text-muted">
                  {post.excerpt}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="container-custom section-padding">
          <div className="glass-card overflow-hidden p-8 md:p-12">
            <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="section-label">Have a project in mind?</p>
                <h2 className="mt-5 max-w-3xl font-heading text-[clamp(2.8rem,7vw,6.5rem)] leading-[0.95] tracking-[-0.06em]">
                  Let&apos;s build something useful.
                </h2>
              </div>
              <div>
                <p className="text-sm leading-7 text-muted">
                  I&apos;m open to internships, collaborations, and
                  interesting problems in AI and software development.
                </p>
                <a
                  className="mt-7 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 text-sm font-bold text-black transition-all hover:-translate-y-1 hover:shadow-[0_0_28px_rgba(0,229,255,0.3)]"
                  href={`mailto:${profile.social.email.trim()}?subject=Portfolio%20enquiry`}
                >
                  <MailIcon />
                  Start a conversation
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="container-custom py-10">
          <div className="divider mb-8" />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="font-mono text-xs text-muted">
              &copy; 2026 {profile.name}
            </p>
            <div className="flex items-center gap-4">
              <a
                className="text-muted transition-colors hover:text-primary"
                href={profile.social.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <GithubIcon />
              </a>
              <a
                className="text-muted transition-colors hover:text-primary"
                href={profile.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon />
              </a>
              <a
                className="text-muted transition-colors hover:text-primary"
                href={`mailto:${profile.social.email.trim()}`}
                aria-label="Email"
              >
                <MailIcon />
              </a>
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
