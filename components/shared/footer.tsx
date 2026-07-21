import Link from "next/link";
import { Container } from "./container";

export function Footer() {
  return (
    <footer className="w-full bg-[#171717] text-zinc-300 pt-16 pb-8">
      <Container>
        {/* Top Section */}
        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-4 mb-16">
          {/* Brand & Bio */}
          <div className="max-w-sm">
            <Link href="/" className="inline-block mb-6">
              <span className="text-2xl font-bold tracking-tight text-white">
                Rokunujaman
              </span>
            </Link>
            <p className="text-[15px] leading-relaxed text-zinc-300">
              CSE student at BAUST, Saidpur.<br />
              Building a clean portfolio presence<br />
              with the details left minimal for now.
            </p>
          </div>

          {/* Links Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10 md:gap-16 lg:gap-24">
            {/* NAVIGATE */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Navigate</h3>
              <Link href="/" className="text-sm font-medium hover:text-white transition-colors">Home</Link>
              <Link href="#skill" className="text-sm font-medium hover:text-white transition-colors">Skills</Link>
              <Link href="#experience" className="text-sm font-medium hover:text-white transition-colors">Experience</Link>
              <Link href="#projects" className="text-sm font-medium hover:text-white transition-colors">Projects</Link>
            </div>
            {/* MORE */}
            <div className="flex flex-col gap-4">
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">More</h3>
              <Link href="#blog" className="text-sm font-medium hover:text-white transition-colors">Blog</Link>
              <Link href="#contact" className="text-sm font-medium hover:text-white transition-colors">Contact</Link>
              <span className="text-sm font-medium text-zinc-500">CV unavailable</span>
            </div>
            {/* ELSEWHERE */}
            <div className="flex flex-col gap-4 col-span-2 md:col-span-1 mt-2 md:mt-0">
              <h3 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2">Elsewhere</h3>
              <p className="text-sm leading-relaxed text-zinc-500">Social links are blank for now.</p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-zinc-800/80 text-center">
          <p className="text-sm text-zinc-400">
            © 2026 Md. Rokunujaman Sarker. Built with precision.
          </p>
        </div>
      </Container>
    </footer>
  );
}
