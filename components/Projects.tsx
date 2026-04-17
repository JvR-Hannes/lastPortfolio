"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { featuredProjects, otherProjects } from "./site-data";

type GalleryState = {
  title: string;
  images: string[];
  index: number;
} | null;

function ProjectGalleryModal({
  gallery,
  onClose,
  onNext,
  onPrev,
  onSelect,
}: {
  gallery: GalleryState;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
  onSelect: (index: number) => void;
}) {
  useEffect(() => {
    if (!gallery) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowRight") onNext();
      if (event.key === "ArrowLeft") onPrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [gallery, onClose, onNext, onPrev]);

  if (!gallery) return null;

  const currentImage = gallery.images[gallery.index];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 px-4 py-8 animate-fadeIn"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
      aria-label={`${gallery.title} image gallery`}
    >
      <div
        className="relative w-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-14 right-0 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20"
          aria-label="Close gallery"
        >
          Close
        </button>

        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-black animate-scaleIn">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={currentImage}
              alt={`${gallery.title} screenshot ${gallery.index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, 90vw"
              className="object-contain"
              priority
            />
          </div>

          <button
            type="button"
            onClick={onPrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 text-white transition hover:bg-slate-800"
            aria-label="Previous image"
          >
            ←
          </button>

          <button
            type="button"
            onClick={onNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-slate-900/80 px-4 py-3 text-white transition hover:bg-slate-800"
            aria-label="Next image"
          >
            →
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-white">{gallery.title}</p>
            <p className="text-sm text-slate-400">
              Image {gallery.index + 1} of {gallery.images.length}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
          {gallery.images.map((image, index) => {
            const isActive = index === gallery.index;

            return (
              <button
                key={image}
                type="button"
                onClick={() => onSelect(index)}
                className={`relative overflow-hidden rounded-2xl border transition ${
                  isActive
                    ? "border-white/60"
                    : "border-white/10 hover:border-white/30"
                }`}
                aria-label={`View image ${index + 1}`}
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={image}
                    alt={`${gallery.title} thumbnail ${index + 1}`}
                    fill
                    sizes="(max-width: 768px) 33vw, 16vw"
                    className="object-cover"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const [gallery, setGallery] = useState<GalleryState>(null);

  const openGallery = (title: string, images: string[], index = 0) => {
    setGallery({ title, images, index });
  };

  const closeGallery = () => {
    setGallery(null);
  };

  const goToNext = () => {
    setGallery((current) => {
      if (!current) return null;

      return {
        ...current,
        index: (current.index + 1) % current.images.length,
      };
    });
  };

  const goToPrev = () => {
    setGallery((current) => {
      if (!current) return null;

      return {
        ...current,
        index:
          (current.index - 1 + current.images.length) % current.images.length,
      };
    });
  };

  const selectImage = (index: number) => {
    setGallery((current) => {
      if (!current) return null;
      return { ...current, index };
    });
  };

  return (
    <>
      <section id="projects" className="section-shell pt-10">
        <p className="pill inline-flex">Projects</p>

        <h2 className="section-title mt-6">
          Real projects, practical work, and steady growth.
        </h2>

        <p className="section-copy">
          A selection of projects that reflect my progress from frontend
          fundamentals into more practical TypeScript, business-focused, and
          application-style work.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project, index) => (
            <article
              key={project.title}
              className="group card flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <button
                type="button"
                onClick={() => openGallery(project.title, project.images, 0)}
                className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-left"
                aria-label={`Open gallery for ${project.title}`}
              >
                <div className="relative aspect-[16/10]">
                  <div className="absolute inset-0 z-10 bg-black/0 transition duration-300 group-hover:bg-black/10">
                    <Image
                      src={project.images[0]}
                      alt={`${project.title} screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 50vw"
                      priority={index === 0}
                      className="object-cover transition duration-500 ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                </div>
              </button>

              <div className="mt-3 flex items-center justify-between gap-3">
                <p className="text-xs uppercase tracking-[0.2em] text-slate-500">
                  {project.year}
                </p>
                <button
                  type="button"
                  onClick={() => openGallery(project.title, project.images, 0)}
                  className="text-sm font-medium text-slate-300 transition hover:text-white"
                >
                  View gallery
                </button>
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mt-4 leading-7 text-slate-300">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="pill">
                    {item}
                  </span>
                ))}
              </div>

              <p className="mt-5 text-sm leading-6 text-slate-400">
                {project.challenge}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
                <span>{project.images.length} screenshots</span>
              </div>

              <div className="mt-auto flex flex-wrap gap-5 pt-8 text-sm font-medium text-white">
                {project.liveUrl && project.liveUrl !== "#" && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow"
                  >
                    Live demo
                  </a>
                )}

                {project.githubUrl && project.githubUrl !== "#" && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="link-arrow"
                  >
                    Source code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16">
          <p className="pill inline-flex">More projects</p>

          <p className="section-copy mt-6">
            Additional work that shows my range across frontend practice
            projects, business websites, and utility-style applications.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {otherProjects.map((project) => (
              <article key={project.title} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-xl font-semibold text-white">
                    {project.title}
                  </h3>
                  <span className="text-xs uppercase tracking-[0.2em] text-slate-500">
                    {project.year}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="pill">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-white">
                  {project.liveUrl && project.liveUrl !== "#" && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow"
                    >
                      Live demo
                    </a>
                  )}

                  {project.githubUrl && project.githubUrl !== "#" && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="link-arrow"
                    >
                      Source code
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <ProjectGalleryModal
        gallery={gallery}
        onClose={closeGallery}
        onNext={goToNext}
        onPrev={goToPrev}
        onSelect={selectImage}
      />
    </>
  );
}
