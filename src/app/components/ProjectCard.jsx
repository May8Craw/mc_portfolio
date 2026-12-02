"use client";

import React, { useState } from "react";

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

export default function ProjectCard({ item }) {
  const [open, setOpen] = useState(false);
  const subItems = item.items ?? [];
  const hasDropdown = subItems.length > 0;

  return (
    <div className="group rounded-2xl border-2 border-base-content/20 p-4 transition-transform duration-200 hover:scale-102 hover:border-base-content/80">
      <div className="flex flex-col gap-2 justify-between">
        <div className="flex items-center justify-between gap-3">
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-1 items-center justify-between gap-2"
          >
            <h2 className="text-lg font-semibold">{item.title}</h2>
            <ArrowIcon />
          </a>

          {hasDropdown && (
            <button
              type="button"
              onClick={() => setOpen((prev) => !prev)}
              aria-expanded={open}
              className="shrink-0 cursor-pointer rounded-lg border border-base-content/25 px-2.5 py-1 text-xs font-medium text-base-content/80 hover:border-base-content/60 hover:text-base-content"
            >
              {open ? "Hide" : `More (${subItems.length})`}
            </button>
          )}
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

      {hasDropdown && open && (
        <div className="mt-4 flex flex-col gap-2 border-t border-base-content/15 pt-3">
          {subItems.map((sub, subIdx) => (
            <a
              key={subIdx}
              href={sub.link}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl border border-base-content/15 bg-base-200/50 p-3 transition-colors hover:border-base-content/50"
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-base-content">
                  {sub.title}
                </h3>
                <ArrowIcon />
              </div>
              {sub.description && (
                <p className="mt-1 text-xs text-base-content/80 sm:text-sm">
                  {sub.description}
                </p>
              )}
              {sub.tags && sub.tags.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {sub.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="rounded-md border border-gray-400 px-2.5 text-[11px] font-medium text-base-content/70"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
