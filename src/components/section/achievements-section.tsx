import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function AchievementsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-4">
      {/* Header */}
      <BlurFade delay={BLUR_FADE_DELAY * 11}>
        <div className="flex flex-col gap-y-1">
          <span className="inline-flex w-fit items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            Beyond Coding
          </span>
          <h2 className="text-xl font-bold mt-2">I like challenging myself</h2>
        </div>
      </BlurFade>

      {/* Timeline */}
      <div className="relative ml-3 border-l border-border pl-6">
        {DATA.achievements.map((item, index) => (
          <BlurFade key={item.title} delay={BLUR_FADE_DELAY * 12 + index * 0.08}>
            <div className="relative mb-8 last:mb-0">
              {/* Timeline dot */}
              <div className="absolute -left-[1.65rem] top-1 size-3 rounded-full bg-foreground border-2 border-background ring-2 ring-border" />

              {/* Content */}
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  {item.icon && (
                    <span className="text-base" aria-hidden="true">{item.icon}</span>
                  )}
                  <h3 className="font-semibold text-sm leading-snug">{item.title}</h3>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{item.dates}</span>
                  {item.location && (
                    <>
                      <span>·</span>
                      <span>{item.location}</span>
                    </>
                  )}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  {item.description}
                </p>
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
