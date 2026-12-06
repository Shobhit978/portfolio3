"use client";

import { Dock, DockIcon } from "@/components/magicui/dock";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";
import { DATA } from "@/data/resume";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";

// Navigation items (in-page anchors + home)
const NAV_SECTION = DATA.navbar.filter(
  (item) => item.href.startsWith("/#") || item.href === "/"
);

// External links (https, mailto, resume pdf)
const EXTERNAL_SECTION = DATA.navbar.filter(
  (item) =>
    item.href.startsWith("https://") ||
    item.href.startsWith("mailto:") ||
    item.href === "/resume.pdf"
);

export default function Navbar() {
  return (
    <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <Dock className="pointer-events-auto">
        {/* Nav anchors */}
        {NAV_SECTION.map((item) => {
          const Icon = item.icon;
          return (
            <DockIcon key={item.label}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      href={item.href}
                      aria-label={item.label}
                      className="flex size-full items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    />
                  }
                >
                  <Icon className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          );
        })}

        <Separator orientation="vertical" className="mx-1 hidden h-8 self-end mb-1 sm:block" />

        {/* External links */}
        {EXTERNAL_SECTION.map((item) => {
          const Icon = item.icon;
          const isExternal =
            item.href.startsWith("https://") ||
            item.href.startsWith("mailto:");
          return (
            <DockIcon key={item.label}>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Link
                      href={item.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      aria-label={item.label}
                      className="flex size-full items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                    />
                  }
                >
                  <Icon className="size-4" />
                </TooltipTrigger>
                <TooltipContent side="top" sideOffset={8}>
                  <p>{item.label}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          );
        })}

        <Separator orientation="vertical" className="mx-1 hidden h-8 self-end mb-1 sm:block" />

        {/* Theme toggle */}
        <DockIcon>
          <ThemeToggle />
        </DockIcon>
      </Dock>
    </div>
  );
}
