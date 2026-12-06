import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function EducationSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      <BlurFade delay={BLUR_FADE_DELAY * 5}>
        <h2 className="text-xl font-bold">Education</h2>
      </BlurFade>
      <div className="flex flex-col gap-5">
        {DATA.education.map((edu, index) => (
          <BlurFade key={edu.school + edu.degree} delay={BLUR_FADE_DELAY * 6 + index * 0.05}>
            <Link
              href={edu.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-x-3 group"
            >
              {/* Logo / initials badge */}
              <div className="flex items-center gap-x-3 flex-1 min-w-0">
                <div className="size-9 shrink-0 flex items-center justify-center rounded-full border border-border bg-muted text-xs font-bold text-muted-foreground ring-2 ring-border/40 overflow-hidden">
                  {edu.logoUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={edu.logoUrl} alt={edu.school} loading="lazy" className="size-full object-contain" />
                  ) : (
                    <span>
                      {edu.school
                        .split(" ")
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join("")}
                    </span>
                  )}
                </div>

                {/* Name + degree */}
                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5 font-semibold text-sm leading-none truncate">
                    <span className="truncate">{edu.school}</span>
                    <ArrowUpRight className="size-3 text-muted-foreground opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" aria-hidden />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {edu.degree}{edu.field ? ` · ${edu.field}` : ""}
                  </div>
                  {edu.score && (
                    <div className="text-xs text-muted-foreground">Score: {edu.score}</div>
                  )}
                </div>
              </div>

              {/* Year range */}
              <div className="text-xs tabular-nums text-muted-foreground text-right shrink-0">
                {edu.start} – {edu.end}
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
