"use client";

import React, { useEffect, useId, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";


function getImageTab(img) {
  if (!img || typeof img === "string") return "synopsis";
  return String(img.tab || "synopsis").toLowerCase().trim();
}

function imageMatchesTab(img, targetTab) {
  return getImageTab(img) === String(targetTab).toLowerCase().trim();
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
  cx: 0.5,
  cy: 0.5,
  outerR: 0.5,
  innerR: 0.37,
});

const STAR_BORDER = STAR_POINTS.split(" ")
  .map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return `${(x * 100).toFixed(1)},${(y * 100).toFixed(1)}`;
  })
  .join(" ");

  const FOUR_POINT_STAR_POINTS = makeStarPoints({
  points: 4,
  cx: 0.5,
  cy: 0.5,
  outerR: 0.5,
  innerR: 0.22,
});

const FOUR_POINT_STAR_BORDER = FOUR_POINT_STAR_POINTS.split(" ")
  .map((pair) => {
    const [x, y] = pair.split(",").map(Number);
    return `${(x * 100).toFixed(1)},${(y * 100).toFixed(1)}`;
  })
  .join(" ");

function StarClipDefs({ clipId }) {
  return (
    <svg
      width="0"
      height="0"
      className="pointer-events-none absolute"
      aria-hidden="true"
    >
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
      {/* Star Border */}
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

function ModalStarButton({
  label,
  active,
  onClick,
  className = "",
  floatDelay = "0s",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`group relative flex h-50 w-50 cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-110 active:scale-95 ${className}`}
    >
      <div
        className="star-float relative flex h-full w-full items-center justify-center"
        style={{ animationDelay: floatDelay }}
      >
        <svg
          viewBox="0 0 100 100"
          className={`h-full w-full transition-all duration-200 ${
            active
              ? "scale-105 text-amber-200 drop-shadow-[0_0_16px_rgba(253,230,138,0.9)]"
              : "text-base-200/75 group-hover:text-base-200"
          }`}
          aria-hidden="true"
        >
          <polygon
            points={FOUR_POINT_STAR_BORDER}
            fill="currentColor"
            stroke="currentColor"
            className={
              active
                ? "text-white"
                : "text-base-content/35 group-hover:text-base-content/80"
            }
            strokeWidth={active ? "5" : "4"}
            strokeLinejoin="round"
          />
        </svg>

        <span
          className={`pointer-events-none absolute px-2 text-center text-xl font-semibold leading-tight transition-transform duration-200 group-hover:-rotate-3 ${
            active ? "text-neutral-950" : "text-base-content/80"
          }`}
        >
          {label}
        </span>
      </div>
    </button>
  );
}

function normalizeImage(img, projectTitle, index) {
  if (typeof img === "string") {
    return {
      src: img,
      alt: `${projectTitle} screenshot ${index + 1}`,
      caption: "",
    };
  }
  return {
    src: img.src,
    alt: img.alt || img.caption || `${projectTitle} screenshot ${index + 1}`,
    caption: img.caption || "",
  };
}

function buildModalFlow(project) {
  if (Array.isArray(project.sections) && project.sections.length > 0) {
    return project.sections
      .filter((block) => {
        if (block.type !== "image") return true;
        return getImageTab(block) === "synopsis";
      })
      .map((block, idx) => {
        if (block.type === "image") {
          return {
            kind: "image",
            key: `sec-${idx}`,
            ...normalizeImage(block, project.title, idx),
          };
        }
        return {
          kind: "text",
          key: `sec-${idx}`,
          content: block.content ?? "",
        };
      });
  }

  const rawText = project.longDescription || project.description || "";
  const paragraphs = rawText
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const images = (project.images ?? [])
    .filter((img) => imageMatchesTab(img, "synopsis"))
    .map((img, i) => normalizeImage(img, project.title, i));

  if (paragraphs.length === 0) {
    return images.map((img, idx) => ({
      kind: "image",
      key: `img-${idx}`,
      ...img,
    }));
  }

  if (images.length === 0) {
    return paragraphs.map((content, idx) => ({
      kind: "text",
      key: `txt-${idx}`,
      content,
    }));
  }

  const flow = [];
  const total = Math.max(paragraphs.length, images.length);
  for (let i = 0; i < total; i++) {
    if (i < paragraphs.length) {
      flow.push({
        kind: "text",
        key: `txt-${i}`,
        content: paragraphs[i],
      });
    }
    if (i < images.length) {
      flow.push({
        kind: "image",
        key: `img-${i}`,
        ...images[i],
      });
    }
  }
  return flow;
}

function buildTabItems(textOrBlocks, images, tabName, fallbackText) {
  const matchedImages = (images ?? [])
    .filter((img) => imageMatchesTab(img, tabName))
    .map((img, idx) => ({
      kind: "image",
      key: `${tabName}-img-${idx}`,
      src: typeof img === "string" ? img : img.src,
      alt:
        typeof img === "string"
          ? `${tabName} image ${idx + 1}`
          : img.alt || img.caption || `${tabName} image ${idx + 1}`,
      caption: typeof img === "string" ? "" : img.caption || "",
    }));

  if (!textOrBlocks) {
    const base = matchedImages.length > 0 ? [] : [{ kind: "text", key: `${tabName}-empty`, content: fallbackText }];
    return [...base, ...matchedImages];
  }

  const blocks = Array.isArray(textOrBlocks)
    ? textOrBlocks.map((entry, idx) =>
        typeof entry === "object" && entry?.type === "image"
          ? {
              kind: "image",
              key: `${tabName}-blk-img-${idx}`,
              src: entry.src,
              alt: entry.alt || entry.caption || `${tabName} image ${idx + 1}`,
              caption: entry.caption || "",
            }
          : {
              kind: "text",
              key: `${tabName}-txt-${idx}`,
              content: typeof entry === "string" ? entry : entry?.content ?? "",
            }
      )
    : String(textOrBlocks)
        .split(/\n\s*\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((content, idx) => ({
          kind: "text",
          key: `${tabName}-txt-${idx}`,
          content,
        }));

  return [...blocks, ...matchedImages];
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
        const idMatch =
          p.id && String(p.id).trim().toLowerCase() === decodedParam;
        const titleMatch =
          p.title && String(p.title).trim().toLowerCase() === decodedParam;
        return idMatch || titleMatch;
      }) ?? null
    );
  };

  const [activeProject, setActiveProject] = useState(() =>
    findProject(activeParam)
  );
  const [activeTab, setActiveTab] = useState("synopsis");

  useEffect(() => {
    setActiveProject(findProject(activeParam));
  }, [activeParam]);

  useEffect(() => {
    setActiveTab("synopsis");
  }, [activeProject]);

  const openModal = (proj) => {
    setActiveProject(proj);
    router.replace(`/projects?project=${getProjectKey(proj)}`, {
      scroll: false,
    });
  };

  const closeModal = () => {
    setActiveProject(null);
    router.replace("/projects", { scroll: false });
  };

  const modalFlow = activeProject ? buildModalFlow(activeProject) : [];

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

      <div>

          <h2 className="gap-2 py-10 px-2">
          See more specific artwork and concepts on my {" "}
          <a 
          href="https://may_craw.artstation.com/"
          className="cursor-pointer font-medium text-primary hover:underline focus:outline-none"
           >ArtStation</a>
           {" "}! 
          </h2>

      </div>

      {activeProject && (
        <div
          onClick={closeModal}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-3 bg-black/60 p-4"
        >

          {/* Mobile star switcher */}
          <div
            className="flex items-center gap-2 md:hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <ModalStarButton
              label="Synopsis"
              active={activeTab === "synopsis"}
              onClick={() => setActiveTab("synopsis")}
              floatDelay="0s"
              className="h-20 w-20"
            />
            <ModalStarButton
              label="Process"
              active={activeTab === "process"}
              onClick={() => setActiveTab("process")}
              floatDelay="0.6s"
              className="h-20 w-20"
            />
            <ModalStarButton
              label="Reflections"
              active={activeTab === "reflections"}
              onClick={() => setActiveTab("reflections")}
              floatDelay="1.2s"
              className="h-20 w-20"
            />
          </div>

          <div
            className="relative flex w-full max-w-lg items-start justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left margin floating star */}
            <ModalStarButton
              label="Synopsis"
              active={activeTab === "synopsis"}
              onClick={() => setActiveTab("synopsis")}
              floatDelay="0s"
              className="hidden md:flex md:absolute md:-left-36 md:top-40 lg:-left-90"
            />

            {/* Right margin floating stars */}
            <div>
              <ModalStarButton
                label="Process"
                active={activeTab === "process"}
                onClick={() => setActiveTab("process")}
                floatDelay="0.6s"
                className="hidden md:flex md:flex-col md:gap-5 md:absolute md:-right-36 md:top-10 lg:-right-90"
              />

              <ModalStarButton
                label="Reflections"
                active={activeTab === "reflections"}
                onClick={() => setActiveTab("reflections")}
                floatDelay="1.2s"
                className="hidden md:flex md:flex-col md:gap-5 md:absolute md:-right-36 md:top-100 lg:-right-90"
              />
            </div>
            </div>


          
          <div
            role="dialog"
            aria-modal="true"
            className="min-h-[85vh] max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-content/20 bg-base-100 p-6 text-base-content shadow-xl"
            onClick={(e) => e.stopPropagation()}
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

            <div>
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
              </div>

              {activeTab === "synopsis" && (
                <div className="mt-4 flex flex-col space-y-4">
                  {modalFlow.map((block) => {
                    if (block.kind === "image") {
                      return (
                        <figure
                          key={block.key}
                          className="overflow-hidden rounded-xl border border-base-content/15 bg-base-200/50"
                        >
                          <img
                            src={block.src}
                            alt={block.alt}
                            className="w-full object-cover"
                          />
                          {block.caption && (
                            <figcaption className="px-3.5 py-2 text-center text-xs text-base-content/75">
                              {block.caption}
                            </figcaption>
                          )}
                        </figure>
                      );
                    }

                    return (
                      <p
                        key={block.key}
                        className="whitespace-pre-line text-sm leading-relaxed text-base-content/85 sm:text-base"
                      >
                        {block.content}
                      </p>
                    );
                  })}
                </div>
              )}

              {activeTab === "process" && (
                <div className="mt-4 flex flex-col space-y-4">
                  {buildTabItems(
                    activeProject.process,
                    activeProject.images,
                    "process",
                    "Process details coming soon for this project. Stay tuned! (˵ •̀ ᴗ - ˵ ) ✧"
                  ).map((block) =>
                    block.kind === "image" ? (
                      <figure
                        key={block.key}
                        className="overflow-hidden rounded-xl border border-base-content/15 bg-base-200/50"
                      >
                        <img
                          src={block.src}
                          alt={block.alt}
                          className="w-full object-cover"
                        />
                        {block.caption && (
                          <figcaption className="px-3.5 py-2 text-center text-xs text-base-content/75">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    ) : (
                      <p
                        key={block.key}
                        className="whitespace-pre-line text-sm leading-relaxed text-base-content/85 sm:text-base"
                      >
                        {block.content}
                      </p>
                    )
                  )}
                </div>
              )}

              {activeTab === "reflections" && (
                <div className="mt-4 flex flex-col space-y-4">
                  {buildTabItems(
                    activeProject.reflections,
                    activeProject.images,
                    "reflections",
                    "Reflections coming soon for this project. Stay tuned! (˵ •̀ ᴗ - ˵ ) ✧"
                  ).map((block) =>
                    block.kind === "image" ? (
                      <figure
                        key={block.key}
                        className="overflow-hidden rounded-xl border border-base-content/15 bg-base-200/50"
                      >
                        <img
                          src={block.src}
                          alt={block.alt}
                          className="w-full object-cover"
                        />
                        {block.caption && (
                          <figcaption className="px-3.5 py-2 text-center text-xs text-base-content/75">
                            {block.caption}
                          </figcaption>
                        )}
                      </figure>
                    ) : (
                      <p
                        key={block.key}
                        className="whitespace-pre-line text-sm leading-relaxed text-base-content/85 sm:text-base"
                      >
                        {block.content}
                      </p>
                    )
                  )}
                </div>
              )}
            </div>
          </div>
      )}
    </div>
  );
}
