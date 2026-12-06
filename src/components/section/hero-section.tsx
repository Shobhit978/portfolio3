import Link from "next/link";

import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.04;

const iconButton = cn(
  buttonVariants({ variant: "ghost", size: "icon" }),
  "rounded-full size-9"
);

export default function HeroSection() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="flex flex-col-reverse gap-6 md:flex-row md:items-start md:justify-between">
        {/* Text content */}
        <div className="flex flex-col gap-3 md:max-w-[75%]">
          <h1 className="flex flex-wrap items-center gap-2 text-3xl font-bold tracking-tight sm:text-4xl xl:text-5xl">
            <BlurFadeText
              delay={BLUR_FADE_DELAY}
              className="text-3xl font-bold tracking-tight sm:text-4xl xl:text-5xl"
              text="Hi, I'm Shobhit"
            />
            <span className="wave text-3xl sm:text-4xl xl:text-5xl" aria-hidden="true">
              👋
            </span>
          </h1>

          <BlurFadeText
            className="text-sm text-muted-foreground md:text-base"
            delay={BLUR_FADE_DELAY * 2}
            text={DATA.description}
          />

          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <p className="max-w-prose text-sm leading-relaxed text-muted-foreground">
              {DATA.summary.split("\n\n")[0]}
            </p>
          </BlurFade>

          {/* Social links */}
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="mt-1 flex gap-2">
              {DATA.contact.social.GitHub && (
                <Link
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className={iconButton}
                >
                  <Icons.github className="size-4" />
                </Link>
              )}
              {DATA.contact.social.LinkedIn && (
                <Link
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className={iconButton}
                >
                  <Icons.linkedin className="size-4" />
                </Link>
              )}
              <Link
                href={`mailto:${DATA.contact.email}`}
                aria-label="Send email"
                className={iconButton}
              >
                <Icons.email className="size-4" />
              </Link>
            </div>
          </BlurFade>
        </div>

        {/* Avatar */}
        <BlurFade
          delay={BLUR_FADE_DELAY}
          className="flex-shrink-0 flex justify-center md:justify-end"
        >
          <Avatar className="size-24 border-2 border-border shadow-md ring-2 ring-muted md:size-28">
            <AvatarImage
              src={DATA.avatarUrl}
              alt={DATA.name}
              loading="eager"
              className="object-[center_35%]"
            />
            <AvatarFallback className="text-lg font-bold">
              {DATA.initials}
            </AvatarFallback>
          </Avatar>
        </BlurFade>
      </div>
    </div>
  );
}
