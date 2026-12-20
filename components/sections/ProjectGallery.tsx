"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { projects, visibleProjectPhotos, type Project } from "@/data/projects";

type ProjectGalleryProps = {
  photos?: readonly Project[];
  title?: string;
  id?: string;
  home?: boolean;
  pageHeading?: boolean;
  variant?: "service";
};

const mobileProjectLimit = 4;

/** Shows published projects and opens a larger view of each photo. */
export default function ProjectGallery({ photos = projects, title = "Exterior Projects", id, home = false, pageHeading = false, variant }: ProjectGalleryProps) {
  const publishedProjects = visibleProjectPhotos(photos);
  const serviceGallery = variant === "service";
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = publishedProjects[activeIndex];

  if (!activeProject) return null;
  const columns = publishedProjects.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3";
  const grid = serviceGallery
    ? publishedProjects.length > 1
      ? "grid-flow-col auto-cols-[min(85vw,calc(100%-2.5rem))] gap-4 overflow-x-auto overscroll-x-contain snap-x snap-mandatory [scrollbar-width:thin] pb-2 md:auto-cols-[46%] md:gap-5 min-[1200px]:auto-cols-auto min-[1200px]:grid-flow-row min-[1200px]:grid-cols-3 min-[1200px]:gap-6 min-[1200px]:overflow-visible min-[1200px]:snap-none min-[1200px]:pb-0"
      : "min-[1200px]:grid-cols-3"
    : home
      ? "grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-3"
      : `gap-5 sm:grid-cols-2 ${publishedProjects.length === 2 ? "max-w-3xl" : columns}`;

  function movePhoto(direction: number) {
    const count = home && window.matchMedia("(width < 768px)").matches
      ? Math.min(mobileProjectLimit, publishedProjects.length)
      : publishedProjects.length;
    setActiveIndex(index => (index + direction + count) % count);
  }

  return (
    <section id={id} aria-label={title} className={`scroll-mt-24 ${serviceGallery ? "py-12 md:py-16 min-[1200px]:py-24" : "py-10 md:py-16"} ${home ? "bg-tint" : "bg-canvas"}`}>
      <Container>
        {pageHeading
          ? <h1 className="mb-8 text-pretty font-heading text-4xl font-semibold leading-tight tracking-tight text-ink md:mb-10 md:text-5xl">{title}</h1>
          : <SectionHeading title={title} />}
        <ul className={`grid ${grid}`}>
          {publishedProjects.map((project, index) => (
            <li key={`${project.src}-${index}`} className={serviceGallery ? "min-w-0 snap-start" : home && index >= mobileProjectLimit ? "hidden md:list-item" : undefined}>
              <button
                type="button"
                aria-haspopup="dialog"
                aria-label={`View photo: ${project.title}`}
                className={`group block w-full rounded-2xl text-left ${serviceGallery ? "focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent" : ""}`}
                onClick={() => {
                  setActiveIndex(index);
                  dialog.current?.showModal();
                }}
              >
                <span className={`relative block overflow-hidden rounded-2xl bg-panel ${home || serviceGallery ? "aspect-[4/3]" : project.portrait ? "aspect-[4/5]" : "aspect-[5/4]"}`}>
                  <Image
                    src={project.src}
                    alt={project.alt}
                    fill
                    unoptimized
                    data-tone={project.tone}
                    style={{ objectPosition: project.position }}
                    className="project-photo object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105"
                  />
                  <span aria-hidden="true" className={`absolute bottom-3 right-3 grid size-10 place-items-center rounded-full bg-panel text-ink transition-colors group-hover:bg-action group-hover:text-white group-focus-visible:bg-action group-focus-visible:text-white ${home ? "home-gallery-expand max-md:size-8" : serviceGallery ? "size-11" : ""}`}>
                    <Maximize2 aria-hidden="true" className="size-4" />
                  </span>
                </span>
                <span className={`mt-3 block font-semibold text-ink ${home ? "text-sm leading-snug max-md:line-clamp-2 md:text-lg" : serviceGallery ? "text-base leading-snug md:text-lg" : "text-xl"}`}>{project.title}</span>
              </button>
            </li>
          ))}
        </ul>
        {home && (
          <Link href="/gallery" className="mt-4 inline-flex min-h-12 items-center gap-2 font-semibold text-accent underline underline-offset-4 md:hidden">
            View all projects <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        )}
        <dialog
          ref={dialog}
          aria-labelledby={dialogTitleId}
          className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-auto contrast-block rounded-2xl bg-navy p-4 text-ink backdrop:bg-navy/80 sm:p-6"
          onKeyDown={event => {
            if (event.key === "ArrowLeft") movePhoto(-1);
            if (event.key === "ArrowRight") movePhoto(1);
          }}
        >
          <div className="mb-3 flex items-center justify-between gap-4">
            <h3 id={dialogTitleId} aria-live="polite" className="text-lg font-semibold">{activeProject.title}</h3>
            <button
              type="button"
              aria-label="Close photo"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-white/50 hover:bg-white/15"
              onClick={() => dialog.current?.close()}
            >
              <X aria-hidden="true" className="size-5" />
            </button>
          </div>
          <div className="relative h-[min(58dvh,38rem)] w-full">
            <Image src={activeProject.src} alt={activeProject.alt} fill unoptimized data-tone={activeProject.tone} className="project-photo object-contain" />
          </div>
          {publishedProjects.length > 1 && (
            <div className="mt-4 flex justify-center gap-3">
              <button type="button" aria-label="Previous photo" onClick={() => movePhoto(-1)} className="grid size-11 place-items-center rounded-full border border-white/50 hover:bg-white/15">
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <button type="button" aria-label="Next photo" onClick={() => movePhoto(1)} className="grid size-11 place-items-center rounded-full border border-white/50 hover:bg-white/15">
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          )}
        </dialog>
      </Container>
    </section>
  );
}
