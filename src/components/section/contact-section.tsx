import BlurFade from "@/components/magicui/blur-fade";
import { Icons } from "@/components/icons";
import { DATA } from "@/data/resume";
import { FileText } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function ContactSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <BlurFade delay={BLUR_FADE_DELAY * 13}>
        <div className="flex flex-col gap-y-1">
          <span className="inline-flex w-fit items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Contact
          </span>
          <h2 className="text-xl font-bold mt-2">Get in Touch</h2>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-prose mt-1">
            I&apos;m always open to discussing new projects, internship opportunities, collaborations and technology. Feel free to reach out!
          </p>
        </div>
      </BlurFade>

      <BlurFade delay={BLUR_FADE_DELAY * 14}>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label="Send email"
          >
            <Icons.email className="size-4" />
            Email
          </Link>

          {DATA.contact.social.GitHub && (
            <Link
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="GitHub profile"
            >
              <Icons.github className="size-4" />
              GitHub
            </Link>
          )}

          {DATA.contact.social.LinkedIn && (
            <Link
              href={DATA.contact.social.LinkedIn.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              aria-label="LinkedIn profile"
            >
              <Icons.linkedin className="size-4" />
              LinkedIn
            </Link>
          )}

          <Link
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
            aria-label="Download resume"
          >
            <FileText className="size-4" />
            Resume
          </Link>
        </div>
      </BlurFade>
    </div>
  );
}
