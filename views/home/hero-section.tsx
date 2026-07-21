import Image from "next/image";
import { Download, Mail, GraduationCap } from "lucide-react";

import { Button } from "@/components/ui/button";

const highlights = [
  {
    label: "Degree",
    value: "B.Sc.Engg in Computer Science & Engineering (Completed)",
  },
  {
    label: "University",
    value: "Bangladesh Army University of Science & Technology (BAUST), Saidpur",
  },
  {
    label: "Home",
    value: "Chirirbander, Dinajpur, Bangladesh",
  },
];

const skills = ["C", "C++", "Java", "JavaScript", "Python", "Linux", "Firebase", "Android Studio", "Android Development"];

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-28 grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <div className="space-y-8">
        <div className="space-y-4">
          <p className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-4 py-2 text-sm font-medium text-muted-foreground">
            <GraduationCap className="h-4 w-4" />
            BAUST, Saidpur
          </p>
          <div className="space-y-3">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Md. Rokunujaman Sarker
            </h1>
            <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
              B.Sc.Engg graduate in Computer Science &amp; Engineering from BAUST, passionate about software development, Android apps, and building real-world solutions.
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
            href="mailto:rokunujamansarker@gmail.com"
            className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/40 px-5 py-3 text-sm text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
          >
            <Mail className="h-4 w-4" />
            rokunujamansarker@gmail.com
          </a>
        </div>
      </div>

      <div className="grid gap-6">
        <div className="rounded-[2rem] border border-border/60 bg-gradient-to-br from-muted/60 via-background to-muted/20 p-3 shadow-sm">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
            <Image
              src="/Rokunujaman( 45 ).png"
              alt="Md. Rokunujaman Sarker"
              fill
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
              <p className="mt-1 text-sm text-muted-foreground">Chirirbander, Dinajpur, Bangladesh</p>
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