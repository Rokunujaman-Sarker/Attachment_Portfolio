"use client";

import Link from "next/link";
import { Download, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Container } from "./container";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const navLinks = [
  { name: "Home", href: "#home", sectionId: "home" },
  { name: "Skill", href: "#skill" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Blog", href: "#blog" },
  { name: "Contact", href: "#contact" },
];

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Home");

  useEffect(() => {
    const updateActiveLink = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.4;

      let currentActive = navLinks[0].name;

      for (const link of navLinks) {
        const id = link.sectionId ?? link.name.toLowerCase();
        const el = document.getElementById(id);

        if (el && el.offsetTop <= scrollPos) {
          currentActive = link.name;
        }
      }

      setActiveLink(currentActive);
    };

    updateActiveLink();
    window.addEventListener("scroll", updateActiveLink, { passive: true });

    return () => window.removeEventListener("scroll", updateActiveLink);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/90 pt-4 pb-4 backdrop-blur supports-[backdrop-filter]:bg-background/75">
      <Container>
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-1 z-50">
            <span className="text-xl font-bold tracking-tight text-foreground">
              Rokunujaman
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex relative items-center rounded-full border border-border/60 bg-background/95 p-1 shadow-sm">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.name)}
                className={`relative px-5 py-2 text-sm font-medium rounded-full transition-colors z-10 ${
                  activeLink === link.name
                    ? "text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {activeLink === link.name && (
                  <motion.div
                    layoutId="active-nav-pill"
                    className="absolute inset-0 bg-foreground rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-20">{link.name}</span>
              </Link>
            ))}
          </nav>

          {/* Desktop Action */}
          <div className="hidden md:block">
            <Button className="rounded-full px-6 h-11" disabled>
              CV unavailable <Download className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger 
                render={
                  <Button variant="outline" size="icon" className="rounded-full w-10 h-10 border-border/60 shadow-sm" />
                }
              >
                <Menu className="h-4 w-4 text-foreground" />
                <span className="sr-only">Toggle Menu</span>
              </SheetTrigger>
              <SheetContent 
                side="right" 
                className="w-full sm:w-[400px] flex flex-col p-6 border-l-0 [&>button]:rounded-full [&>button]:border [&>button]:border-border/60 [&>button]:w-10 [&>button]:h-10 [&>button]:flex [&>button]:items-center [&>button]:justify-center [&>button]:right-6 [&>button]:top-6 [&>button]:opacity-100 [&>button_svg]:w-4 [&>button_svg]:h-4"
              >
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                
                {/* Mobile Header Inside Sheet */}
                <div className="flex items-center justify-between mt-2 mb-10">
                  <Link href="/" className="flex items-center gap-1" onClick={() => setIsOpen(false)}>
                    <span className="text-xl font-bold tracking-tight text-foreground">
                      Rokunujaman
                    </span>
                  </Link>
                </div>
                
                <div className="flex flex-col gap-6">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      className={`text-lg font-medium transition-colors ${
                        activeLink === link.name
                          ? "text-foreground font-semibold"
                          : "text-foreground/70 hover:text-foreground"
                      }`}
                      onClick={() => {
                        setActiveLink(link.name);
                        setIsOpen(false);
                      }}
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>
                <div className="mt-auto mb-4">
                  <Button className="w-full rounded-full h-12 text-base" disabled>
                    CV unavailable <Download className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
