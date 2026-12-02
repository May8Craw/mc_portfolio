"use client";

import React, { useEffect, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { projects } from "@/data/data";

function ArrowIcon() {
  return (
    <svg
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
      fill="currentColor"
      width="16"
      height="16"
      viewBox="0 0 32 32"
      aria-hidden="true"
      className="transform transition-transform duration-300 group-hover:rotate-45 group-active:rotate-45"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M10 6L10 8 22.59 8 6 24.59 7.41 26 24 9.41 24 22 26 22 26 6 10 6z"></path>
    </svg>
  );
}

export function getProjectKey(project) {
  const raw = project?.id ?? project?.title ?? "";
  return encodeURIComponent(String(raw).trim());
}

function getProjectThumb(item) {
  if (item.thumbnail) return item.thumbnail;
  const first = item.images?.[0];
  if (!first) return null;
  return typeof first === "string" ? first : first.src;
}

function makeStarPoints({
  points = 5,
  cx = 0.5,
  cy = 0.5,
  outerR = 0.48,
  innerR = 0.19,
}) {
  const coords = [];
  const total = points * 2;

  for (let i = 0; i < total; i++) {
    const angle = -Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 === 0 ? outerR : innerR;
    const x = (cx + r * Math.cos(angle)).toFixed(2);
    const y = (cy + r * Math.sin(angle)).toFixed(2);
    coords.push(`${x},${y}`);
  }

  return coords.join(" ");
}

const STAR_POINTS = makeStarPoints({
  points: 6,
  cx: .5,
  cy: .5,
  outerR: .5,
  innerR: .37
});

const STAR_BORDER = STAR_POINTS.split(" ")
  .map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return `${(x * 100).toFixed(1)},${(y * 100).toFixed(1)}`;
  })
  .join(" ");

function StarClipDefs({ clipId }) {
  return (
    <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
      <defs>
        <clipPath id={clipId} clipPathUnits="objectBoundingBox">
          <polygon
            points={STAR_POINTS}
            strokeLinejoin="round"
            strokeWidth="0.06"
          />
        </clipPath>
      </defs>
    </svg>
  );
}

function ProjectStarThumb({ src, alt, className = "" }) {
  const uid = useId().replace(/:/g, "");
  const clipId = `project-star-${uid}`;

  return (
    <div
      className={`relative h-20 w-20 shrink-0 sm:h-24 sm:w-24 ${className}`}
    >
      <StarClipDefs clipId={clipId} />
      <div
        style={{ clipPath: `url(#${clipId})` }}
        className="h-full w-full overflow-hidden bg-base-200"
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      {/* Star Border*/}
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute inset-0 h-full w-full text-base-content/40 transition-colors duration-200 group-hover:text-base-content/85"
        aria-hidden="true"
      >
        <polygon
          points={STAR_BORDER}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export default function ProjectClient({ projects, initialID }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const allProjects = [
    ...(projects.pinProjects ?? []),
    ...(projects.otherProjects ?? []),
  ];

  const activeParam = searchParams.get("project") ?? initialID ?? null;

const findProject = (param) => {
  if (!param) return null;
  const decodedParam = decodeURIComponent(param).trim().toLowerCase();
  return (
    allProjects.find((p) => {
      const idMatch = p.id && String(p.id).trim().toLowerCase() === decodedParam;
      const titleMatch =
        p.title && String(p.title).trim().toLowerCase() === decodedParam;
      return idMatch || titleMatch;
    }) ?? null
  );
};

  const [activeProject, setActiveProject] = useState(() =>
    findProject(activeParam)
  );

  useEffect(() => {
    setActiveProject(findProject(activeParam));
  }, [activeParam]);

  const openModal = (proj) => {
    setActiveProject(proj);
    router.replace(`/projects?project=${getProjectKey(proj)}`, { scroll: false });
  };

  const closeModal = () => {
    setActiveProject(null);
    router.replace("/projects", { scroll: false });
  };

  return (
    <div className="mt-5 w-[100%] p-4 md:w-[700px]">
      <main className="flex flex-col gap-2">
        <h1 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
          ⋆.˚✮  Projects  ✮˚.⋆
        </h1>

<div className="flex flex-col gap-2">
  {allProjects.map((item, index) => {
    const thumbSrc = getProjectThumb(item);

    return (
      <button
        type="button"
        key={index}
        onClick={() => openModal(item)}
        className="group flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-base-content/20 p-4 text-left transition-transform duration-200 hover:scale-102 hover:border-base-content/80"
      >
                {thumbSrc && (
                  <ProjectStarThumb
                    src={thumbSrc}
                    alt={`${item.title} preview`}
                  />
                )}

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-2">
                    <div className="flex items-center justify-between gap-2">
                        <h2 className="text-lg font-semibold">{item.title}</h2>
                        <ArrowIcon />
                    </div>
                    <p className="text-sm text-base-content/80 sm:text-base">
                        {item.description}
                    </p>
                    <div className="mt-1 flex flex-wrap items-center gap-2">
                        {item.tags?.map((tag, idx) => (
                        <span
                            key={idx}
                            className="rounded-md border border-gray-400 px-4 text-xs font-medium text-base-content/70"
                        >
                            {tag}
                        </span>
                        ))}
                    </div>
                    </div>
                </button>
                );
            })}
            </div>
      </main>

      {activeProject && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[88vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-base-content/20 bg-base-100 p-6 shadow-2xl"
          >
            {/* HEADER (PROJECT LINK AND X BUTTON) */}
                <div className="mb-4 flex items-center justify-between gap-4">
                    {activeProject.link ? (
                    <a
                        href={activeProject.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-base-content/25 bg-base-200/70 px-3.5 py-1.5 text-xs font-medium hover:border-base-content/60 sm:text-sm"
                    >
                        Visit Project ↗
                    </a>
                    ) : (
                    <div />
                    )}

                    <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close modal"
                    className="cursor-pointer rounded-lg border border-base-content/20 px-3 py-1 text-sm hover:bg-base-200"
                    >
                    ✕
                    </button>
                </div>
            

            <div className="grid grid-cols-1 gap-6 md:grid-cols-[1fr_1fr] md:items-start">
              <div className='py-6'>
                
                <h2 className="text-2xl font-semibold text-base-content">
                  {activeProject.title}
                </h2>

                {activeProject.tags && activeProject.tags.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeProject.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="rounded-md border border-gray-400 px-3 py-0.5 text-xs font-medium text-base-content/70"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-base-content/85 sm:text-base">
                  {activeProject.longDescription || activeProject.description}
                </p>

              </div>

              {activeProject.images && activeProject.images.length > 0 && (
                <div className="flex flex-col gap-3">
                  {activeProject.images.map((img, i) => {
                    const src = typeof img === "string" ? img : img.src;
                    const alt =
                      typeof img === "string"
                        ? `${activeProject.title} screenshot ${i + 1}`
                        : img.alt || activeProject.title;
                    return (
                      <img
                        key={i}
                        src={src}
                        alt={alt}
                        className="w-full rounded-xl border border-base-content/15 object-cover"
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
