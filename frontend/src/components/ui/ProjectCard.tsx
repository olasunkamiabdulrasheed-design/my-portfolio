import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SafeImage } from "@/components/ui/SafeImage";
import imageManifest from "@/data/image-manifest.json";
import type { ImageAsset } from "@/types";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({ project, className, priority }: ProjectCardProps) {
  const manifest = imageManifest as Record<string, ImageAsset>;
  const fallbackImage = manifest.portfolio;

  return (
    <Link
      href={`/work/${project.slug}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[1.6rem] border border-line/80 bg-panel/70 transition-all duration-500 hover:-translate-y-1 hover:border-white/20 hover:bg-panel",
        className,
      )}
      aria-label={`View case study: ${project.title}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-panel-2">
        <SafeImage
          src={project.image.src}
          fallbackSrc={fallbackImage.src}
          alt={`${project.title} project screenshot`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          placeholder="blur"
          blurDataURL={project.image.blurDataURL}
          className="object-cover object-top transition duration-700 ease-out group-hover:scale-[1.035]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080b] via-transparent to-transparent opacity-80" />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-4 sm:p-5">
          <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/65 backdrop-blur">
            {project.order}
          </span>
          <span className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-white/65 backdrop-blur">
            {project.category}
          </span>
        </div>
        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/35 text-white/80 backdrop-blur transition duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-white">
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <span
            className="h-1 w-6 rounded-full"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          />
          <span className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
            Case study
          </span>
        </div>
        <h3 className="mt-3 text-xl font-semibold text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="muted">
              {tag}
            </Badge>
          ))}
          {project.tags.length > 3 ? (
            <Badge variant="outline">+{project.tags.length - 3}</Badge>
          ) : null}
        </div>
      </div>
    </Link>
  );
}
