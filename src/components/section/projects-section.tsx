import BlurFade from "@/components/magicui/blur-fade";
import { Badge } from "@/components/ui/badge";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const BLUR_FADE_DELAY = 0.04;

export default function ProjectsSection() {
  return (
    <div className="flex min-h-0 flex-col gap-y-6">
      <BlurFade delay={BLUR_FADE_DELAY * 9}>
        <div className="flex flex-col items-center gap-y-2 text-center">
          <span className="inline-flex items-center rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
            My Projects
          </span>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Check out my latest work</h2>
          <p className="text-sm text-muted-foreground max-w-prose">
            I enjoy turning ideas into practical applications. Here are some of the projects I have built to solve real-world problems.
          </p>
        </div>
      </BlurFade>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {DATA.projects.map((project, index) => (
          <BlurFade key={project.title} delay={BLUR_FADE_DELAY * 10 + index * 0.1}>
            <div className="group flex flex-col overflow-hidden rounded-xl border border-border h-full transition-all duration-300 hover:border-foreground/30 hover:shadow-md bg-card">
              <div className="relative overflow-hidden aspect-video bg-muted">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    className="h-full w-full object-contain motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105"
                    sizes="(min-width: 768px) 328px, (min-width: 704px) 672px, calc(100vw - 32px)"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-muted-foreground text-sm">No preview</div>
                )}
                {!project.active && (
                  <div className="absolute top-2 right-2"><Badge variant="secondary" className="text-xs">In Progress</Badge></div>
                )}
              </div>
              <div className="flex flex-col flex-1 p-4 gap-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm leading-tight">{project.title}</h3>
                  {project.dates && <Badge variant="outline" className="text-xs shrink-0">{project.dates}</Badge>}
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed flex-1">{project.description}</p>
                <div className="flex flex-wrap gap-1">
                  {project.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs px-2 py-0.5">{tech}</Badge>
                  ))}
                </div>
                {(project.href || project.links.some((l) => l.href)) && (
                  <div className="flex gap-2 pt-1">
                    {project.href && (
                      <Link href={project.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
                        <ExternalLink className="size-3" />Live Site
                      </Link>
                    )}
                    {project.links.filter((l) => l.type === "Source" && l.href).map((l) => (
                      <Link key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground">
                        <Icons.github className="size-3" />Source
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </BlurFade>
        ))}
      </div>
    </div>
  );
}
