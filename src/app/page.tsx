import ResumePreview from "@/components/sections/ResumePreview";
import Journey from "@/components/sections/Journey";
import ProjectFilters from "@/components/sections/ProjectFilters";
import ContactPanel from "@/components/sections/ContactPanel";
import { email, networks, openToWork } from "@/data/availability";
import CurrentlyLearning from "@/components/sections/CurrentlyLearning";
import TechnicalSkills from "@/components/sections/TechnicalSkills";
import Biography from "@/components/sections/Biography";
import ProfileCard from "@/components/sections/ProfileCard";
import RotatingRole from "@/components/sections/RotatingRole";
import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import { existsSync } from "node:fs";
import { join } from "node:path";
import Background from "@/components/layout/Background";
import SectionHeading from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";
import { ArrowRight } from "lucide-react";

import { featuredProjects } from "@/data/projects";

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

export default function Home() {
  const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
  return (
    <>
      <Background />

      <Navbar />
      <main className="relative z-10">
        <Hero>
          <div className="hj-status" data-open={openToWork}>{openToWork ? "Available for opportunities" : "AI & ML · Lucknow, India"}</div>
          <h1 id="hero-name">
            <span className="gradient-text">HIMANSHU</span>{" "}<br />
            <span className="accent-gradient">JAISWAL.</span>
          </h1>
          <RotatingRole />
          <p className="hj-summary">
            I build Python applications that run language models locally,
            analyze traffic video and automate everyday tasks.
          </p>
          <div className="hj-actions">
            <a href="#projects">Explore My Work <ArrowRight size={18} aria-hidden="true" /></a>
            {hasResume && <a href="/resume.pdf" download>Download resume</a>}
            <a href={profile.social.github} target="_blank" rel="noreferrer">
              <GithubIcon /> GitHub
            </a>
          </div>
        </Hero>

        <section id="about" className="container-custom section-padding">
          <SectionHeading
            number="01"
            label="About"
            title="Curious by nature."
            description="I build tools for local AI and computer vision."
          />
          <div className="hj-about-layout">
            <ProfileCard
              name={profile.name}
              links={networks}
            />
            <div className="glass-card p-5 sm:p-8 xl:p-10">
              <Biography />
            </div>
          </div>
          <TechnicalSkills />
          <CurrentlyLearning />
        </section>

        <section id="projects" className="container-custom section-padding">
          <SectionHeading
            number="02"
            label="Selected work"
            title="Featured projects."
            description="Local AI, computer vision and machine learning projects."
          />
          <ProjectFilters projects={featuredProjects} />
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="
              action-link mt-8
              text-sm
              font-medium
              text-primary
            "
          >
            View All Work on GitHub
            <ArrowRight size={20} />
          </a>
        </section>

        <section id="resume" className="container-custom section-padding">
          <div className="space-y-10">
            <SectionHeading
              number="03"
              label="Resume"
              title="Education & experience"
              description="My studies, internship and current work in AI."
            />
            <div className="space-y-5">
              <Journey />

              {hasResume ? (
                <ResumePreview name={profile.name} />
              ) : email ? (
              <a
                className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-bold transition-colors hover:border-primary hover:text-primary"
                href={`mailto:${email}?subject=Resume%20request`}
              >
                Request full resume
                <ArrowIcon />
              </a>
              ) : null}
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

        <ContactPanel email={email} links={networks} available={openToWork} resume={hasResume} />

        <footer className="container-custom py-10">
          <div className="divider mb-8" />
          <div className="flex flex-wrap items-center justify-between gap-6">
            <p className="font-mono text-xs text-muted">
              &copy; 2026 {profile.name}
            </p>
            <a className="action-link text-primary" href="#top">Back to top ↑</a>
          </div>
        </footer>
      </main>
    </>
  );
}
