import Image from "next/image";
import { Download, Mail, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";
import { personalData } from "@/lib/data/personal-data";
import { skillData } from "@/lib/data/skill-data";
import { experienceData } from "@/lib/data/experience-data";
import { projectData } from "@/lib/data/project-data";
import { blogData } from "@/lib/data/blog-data";
import { contactData } from "@/lib/data/contact-data";

const highlights = [
  { label: "Degree", value: personalData.degree },
  { label: "University", value: personalData.university },
  { label: "Home", value: personalData.location },
];

const skills = ["C", "C++", "Java", "JavaScript", "Python", "Linux", "Firebase", "Android Studio", "Android Development"];

function HeroBanner() {
  return (
    <section id="home" className="scroll-mt-28 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-4 py-2 text-sm font-medium text-muted-foreground">
            👋 Hi, I am {personalData.nickname}
          </p>
          <div className="space-y-3">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {personalData.fullName}
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              {personalData.postDescription}
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.label} className="rounded-3xl border border-border/60 bg-background p-5 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{item.label}</p>
              <p className="mt-3 text-sm leading-6 text-foreground">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">
          <Button disabled className="rounded-full px-6 h-12">
            CV unavailable <Download className="ml-2 h-4 w-4" />
          </Button>
          <a
            href={`mailto:${personalData.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-5 py-3 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            {personalData.email}
          </a>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[2rem] border border-border/60 bg-gradient-to-br from-muted/60 via-background to-muted/20 p-3 shadow-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
            <Image
              src={personalData.profileImage}
              alt={personalData.fullName}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-cover object-top"
              priority
            />
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-1 h-4 w-4 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Home Location</p>
              <p className="mt-1 text-sm text-muted-foreground">{personalData.location}</p>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span key={skill} className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-foreground">
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillSection() {
  return (
    <section id="skill" className="scroll-mt-28 mt-16">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Skills</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{skillData.section_title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground max-w-2xl">{skillData.section_sub_title}</p>

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skillData.skills.map((item) => (
          <article key={item.title} className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">{item.sub_title}</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">{item.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {item.skills.map((s) => (
                <span key={s} className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-foreground">
                  {s}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Experience</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{experienceData.section_title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{experienceData.section_sub_title}</p>

      <div className="mt-6 flex flex-col gap-6">
        {experienceData.experiences.map((exp) => (
          <div key={exp.title} className="flex flex-col gap-1 rounded-2xl border border-border/50 bg-muted/30 p-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-base font-semibold text-foreground">{exp.title}</h3>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                {exp.badge}
              </span>
            </div>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{exp.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span key={tag} className="rounded-full border border-border/60 bg-background px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-8 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Projects</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{projectData.section_title}</h2>
      <p className="mt-2 text-sm text-muted-foreground">{projectData.section_sub_title}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projectData.projects.map((proj) => (
          <article
            key={proj.title}
            className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">
                {proj.icon}
              </span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">
                {proj.badge}
              </span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">{proj.title}</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">{proj.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {proj.tags.map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function BlogSection() {
  return (
    <section id="blog" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Blog</p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">{blogData.section_title}</h2>
      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">{blogData.section_sub_title}</p>
    </section>
  );
}

import { ContactForm } from "@/components/contact-form";

function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-gradient-to-br from-background to-muted/20 p-8 shadow-sm">
      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">// Contact</p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">{contactData.section_title}</h2>
            <p className="mt-4 max-w-md text-base leading-7 text-muted-foreground">{contactData.section_sub_title}</p>
          </div>

          <div className="space-y-4">
            <a
              href={`mailto:${contactData.email}`}
              className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <Mail className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</p>
                <p className="mt-0.5 text-sm font-medium text-foreground truncate">{contactData.email}</p>
              </div>
            </a>

            <a
              href={`tel:${contactData.phoneE164}`}
              className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <span className="text-lg">📞</span>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{contactData.phoneFormatted}</p>
              </div>
            </a>

            <div className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
                <span className="text-lg">📍</span>
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Location</p>
                <p className="mt-0.5 text-sm font-medium text-foreground">{contactData.location} (open to remote)</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-2">
            {contactData.social.github && (
              <a
                href={contactData.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                GitHub ↗
              </a>
            )}
            {contactData.social.linkedIn && (
              <a
                href={contactData.social.linkedIn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                LinkedIn ↗
              </a>
            )}
            {contactData.social.whatsApp && (
              <a
                href={contactData.social.whatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                WhatsApp ↗
              </a>
            )}
            {contactData.social.facebook && (
              <a
                href={contactData.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Facebook ↗
              </a>
            )}
            {contactData.social.instagram && (
              <a
                href={contactData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-transparent px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
              >
                Instagram ↗
              </a>
            )}
          </div>
        </div>

        <div className="rounded-[2rem] border border-border/60 bg-background p-6 md:p-8 shadow-sm">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

export function HeroSection() {
  return (
    <div className="py-10 md:py-16">
      <HeroBanner />
      <SkillSection />
      <ExperienceSection />
      <ProjectsSection />
      <BlogSection />
      <ContactSection />
    </div>
  );
}