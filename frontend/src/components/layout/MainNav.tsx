"use client";

import { Download, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems } from "@/constants/navigation";
import { cn } from "@/lib/utils";

interface MainNavProps {
  siteName: string;
  /** Direct download URL; the button is disabled when no resume is uploaded. */
  resumeHref?: string;
}

/** Tracks which home-page section is under the header while the visitor scrolls. */
function useActiveSection(enabled: boolean): string | null {
  const [active, setActive] = useState<string | null>("home");

  useEffect(() => {
    if (!enabled) return;
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length) {
          setActive(
            visible.sort(
              (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
            )[0].target.id,
          );
        }
      },
      { rootMargin: "-96px 0px -70% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

function useScrolled(threshold = 12): boolean {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function ResumeButton({ href }: { href?: string }) {
  const className = cn(
    buttonVariants({ variant: "default", size: "lg" }),
    "h-9 gap-1.5 rounded-full px-4",
  );
  if (!href) {
    return (
      <span
        role="link"
        aria-disabled="true"
        title="Resume not uploaded yet"
        className={cn(className, "cursor-not-allowed opacity-50")}
      >
        <Download aria-hidden />
        Resume
      </span>
    );
  }
  return (
    <a href={href} className={className}>
      <Download aria-hidden />
      Resume
    </a>
  );
}

export function MainNav({ siteName, resumeHref }: MainNavProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(pathname === "/");
  const scrolled = useScrolled();

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 sm:px-5 sm:pt-4">
      <div
        data-scrolled={scrolled}
        className={cn(
          "glass mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-3 rounded-2xl pr-2 pl-4 transition-shadow duration-300 sm:pl-5 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-4",
        )}
      >
        <Link
          href="/#home"
          aria-label={`${siteName} — home`}
          className="focus-visible:ring-ring font-script flex h-10 items-center justify-center rounded-md px-1 pt-2 text-4xl leading-none outline-none focus-visible:ring-2 sm:text-[2.6rem]"
        >
          {siteName.charAt(0).toUpperCase()}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-0.5 lg:flex"
        >
          {navItems.map((item) => {
            const active = activeId === item.id;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "focus-visible:ring-ring rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2",
                  active
                    ? "bg-foreground/8 text-foreground"
                    : "text-muted-foreground hover:bg-foreground/5 hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center justify-end gap-1.5">
          <ResumeButton href={resumeHref} />
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label="Open navigation menu"
              className={cn(
                buttonVariants({ variant: "ghost", size: "icon" }),
                "size-11 shrink-0 rounded-xl lg:hidden",
              )}
            >
              <Menu className="size-5" aria-hidden />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="bg-background w-[min(22rem,88vw)] gap-0 rounded-l-3xl"
            >
              <SheetHeader className="px-6 pt-6">
                <SheetTitle className="text-lg font-semibold">
                  {siteName}
                </SheetTitle>
              </SheetHeader>
              <nav
                aria-label="Mobile"
                className="flex flex-col gap-1 px-3 pt-4"
              >
                {navItems.map((item) => {
                  const active = activeId === item.id;
                  return (
                    <SheetClose
                      key={item.href}
                      render={
                        <Link
                          href={item.href}
                          aria-current={active ? "page" : undefined}
                        />
                      }
                      className={cn(
                        "flex min-h-12 items-center rounded-xl px-4 text-lg font-medium transition-colors",
                        active
                          ? "bg-accent/12 text-accent"
                          : "text-foreground hover:bg-muted",
                      )}
                    >
                      {item.label}
                    </SheetClose>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
