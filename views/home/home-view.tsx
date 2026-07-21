import { HeroSection } from "@/views/home/hero-section";
import { personalData } from "@/lib/data/personal-data";

export function HomeView() {
  return (
    <div className="py-10 md:py-16">
      <HeroSection />

      {/* ── SKILL SECTION ── */}
      <section id="skill" className="scroll-mt-28 mt-16">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Skills</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Technical expertise</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {/* Programming Languages */}
          <article className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Languages</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">Programming Languages</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Proficient in <strong className="text-foreground">C</strong> and <strong className="text-foreground">C++</strong> for system-level programming,{" "}
              <strong className="text-foreground">Java</strong> for object-oriented development,{" "}
              <strong className="text-foreground">JavaScript</strong> for web, and{" "}
              <strong className="text-foreground">Python</strong> for scripting and automation.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["C", "C++", "Java", "JavaScript", "Python"].map((s) => (
                <span key={s} className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-foreground">{s}</span>
              ))}
            </div>
          </article>

          {/* Mobile Development */}
          <article className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Mobile</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">Android Development</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Building native Android applications using <strong className="text-foreground">Android Studio</strong> with{" "}
              <strong className="text-foreground">Firebase</strong> as the backend database — covering authentication, real-time database, and cloud storage.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Android Studio", "Firebase", "Firebase Database"].map((s) => (
                <span key={s} className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-foreground">{s}</span>
              ))}
            </div>
          </article>

          {/* Tools & OS */}
          <article className="rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Tools & OS</p>
            <h3 className="mt-3 text-lg font-semibold tracking-tight text-foreground">Environment & Tools</h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Comfortable working on <strong className="text-foreground">Linux</strong> and <strong className="text-foreground">Windows</strong> environments, managing version control with <strong className="text-foreground">Git</strong>, running scripts via terminal, and applying <strong className="text-foreground">Networking</strong> fundamentals in real-world setups.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Linux", "Windows", "Git", "Networking", "Terminal"].map((s) => (
                <span key={s} className="rounded-full border border-border/60 bg-muted/40 px-3 py-1 text-xs font-medium text-foreground">{s}</span>
              ))}
            </div>
          </article>

        </div>
      </section>

      {/* ── EXPERIENCE SECTION ── */}
      <section id="experience" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Experience</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Where I&apos;ve worked</h2>

        <div className="mt-6 flex flex-col gap-6">
          {/* Robticks */}
          <div className="flex flex-col gap-1 rounded-2xl border border-border/50 bg-muted/30 p-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-base font-semibold text-foreground">Robticks</h3>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Work Experience</span>
            </div>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Worked at <strong className="text-foreground">Robticks</strong>, gaining hands-on industry experience applying software development skills in a real-world environment. Contributed to projects involving programming, problem-solving, and collaborative development.
            </p>
          </div>

          {/* BAUST */}
          <div className="flex flex-col gap-1 rounded-2xl border border-border/50 bg-muted/30 p-5">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-base font-semibold text-foreground">BAUST — B.Sc.Engg in CSE</h3>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Completed</span>
            </div>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">
              Completed a Bachelor of Science in Engineering (B.Sc.Engg) in Computer Science &amp; Engineering at{" "}
              <strong className="text-foreground">Bangladesh Army University of Science &amp; Technology (BAUST)</strong>, Saidpur.
              Focused on core CS fundamentals, software engineering, algorithms, and practical application development.
            </p>
          </div>
        </div>
      </section>

      {/* ── PROJECTS SECTION ── */}
      <section id="projects" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Projects</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Selected work</h2>
        <p className="mt-2 text-sm text-muted-foreground">A collection of real-world and academic projects built across Android, Web, and Hardware domains.</p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">

          {/* ── Smart Home Android App ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">📱</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Android · Firebase</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Smart Home Dashboard — Android App</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A native Android application built with Android Studio that allows users to monitor and control smart home devices in real time. Uses Firebase Realtime Database for live device state synchronization.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Android Studio", "Java", "Firebase", "Realtime DB"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Smart Home Web App ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">🌐</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Web · Firebase</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Smart Home Dashboard — Web Application</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A responsive web-based dashboard for controlling and monitoring smart home devices. Built with JavaScript and Firebase, providing a browser-accessible interface alongside the Android app.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["JavaScript", "HTML/CSS", "Firebase", "Responsive"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Smart Home Hardware ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">🔧</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Hardware · IoT</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Smart Home Hardware — Implementation</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              Physical implementation of the smart home system using microcontrollers and sensors. Integrates hardware components with the Android and Web dashboards via Firebase to enable real device control.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["IoT", "Microcontroller", "Firebase", "Sensors"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Student Result Management ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">🎓</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Java · OOP</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Student Result Management System</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A Java-based console application to manage and calculate student grades, GPA, and results. Demonstrates strong OOP principles including inheritance, encapsulation, and file I/O.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Java", "OOP", "File I/O", "Console App"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Expense Tracker CLI ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">💰</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Python · CLI</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Expense Tracker — CLI Tool</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A Python command-line tool for tracking daily income and expenses, generating monthly summaries, and saving records to CSV. Practical automation script showcasing Python scripting skills.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Python", "CSV", "Automation", "Linux"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Network Port Scanner ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">🔍</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">Python · Networking</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Network Port Scanner</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A lightweight Python script that scans a target IP address for open ports and displays active services. Built to strengthen networking fundamentals and socket programming knowledge on Linux.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["Python", "Networking", "Sockets", "Linux"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

          {/* ── Calculator (C++) ── */}
          <article className="group flex flex-col rounded-2xl border border-border/60 bg-muted/20 p-6 shadow-sm transition-colors hover:border-foreground/20 hover:bg-muted/40">
            <div className="flex items-start justify-between gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-background border border-border/60 text-xl shadow-sm">🧮</span>
              <span className="rounded-full border border-border/60 bg-background px-3 py-1 text-xs font-medium text-muted-foreground">C++ · Algorithms</span>
            </div>
            <h3 className="mt-4 text-base font-semibold text-foreground">Scientific Calculator — C++</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground flex-1">
              A console-based scientific calculator written in C++ supporting arithmetic, trigonometry, logarithms, and power functions. Showcases strong C++ fundamentals and algorithm implementation.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {["C++", "Math", "Algorithms", "Console"].map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-foreground">{t}</span>
              ))}
            </div>
          </article>

        </div>
      </section>

      {/* ── BLOG SECTION ── */}
      <section id="blog" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-background p-6 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Blog</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Writing space reserved</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">
          This section is ready for future notes, tutorials, or project write-ups when you want to publish them.
        </p>
      </section>

      {/* ── CONTACT SECTION ── */}
      <section id="contact" className="scroll-mt-28 mt-6 rounded-[2rem] border border-border/60 bg-gradient-to-br from-background to-muted/30 p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">Contact</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">Get in touch</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Based in <strong className="text-foreground">{personalData.location}</strong>. Feel free to reach out via phone or any of the platforms below.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

          {/* Gmail */}
          <a
            href={`mailto:${personalData.email}`}
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
              ✉️
            </span>
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Gmail</p>
              <p className="mt-0.5 text-sm font-medium text-foreground truncate">{personalData.email}</p>
            </div>
          </a>

          {/* Phone */}
          <a
            href={`tel:${personalData.phoneE164}`}
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
              📞
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">{personalData.phoneFormatted}</p>
            </div>
          </a>

          {/* WhatsApp */}
          <a
            href={personalData.social.whatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
              💬
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">WhatsApp</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">{personalData.phoneFormatted}</p>
            </div>
          </a>

          {/* Hometown */}
          <div className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground">
              📍
            </span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Hometown</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">{personalData.location}</p>
            </div>
          </div>

          {/* LinkedIn */}
          <a
            href={personalData.social.linkedIn}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground font-bold text-xs">in</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">LinkedIn</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">md-rokunujaman-sarker</p>
            </div>
          </a>

          {/* Facebook */}
          <a
            href={personalData.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground font-bold text-sm">f</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Facebook</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">rokunujaman14</p>
            </div>
          </a>

          {/* GitHub */}
          <a
            href={personalData.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground font-bold text-sm">⌥</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">GitHub</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">Rokunujaman-Sarker</p>
            </div>
          </a>

          {/* Instagram */}
          <a
            href={personalData.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-4 rounded-2xl border border-border/60 bg-background p-4 shadow-sm transition-colors hover:border-foreground/30 hover:bg-muted/30"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-muted text-foreground font-bold text-sm">📷</span>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Instagram</p>
              <p className="mt-0.5 text-sm font-medium text-foreground">rokunujaman</p>
            </div>
          </a>

        </div>
      </section>
    </div>
  );
}