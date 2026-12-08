"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { projects } from "@/data/data";

export function getProjectKey(project) {
  const raw = project?.id ?? project?.title ?? "";
  return encodeURIComponent(String(raw).trim());
}

function NavStar() {
  return (
    <span
      aria-hidden="true"
      className="select-none text-xs text-base-content/50"
    >
      ✦
    </span>
  );
}

export default function Navbar() {
  const [hideOnMobile, setHideOnMobile] = useState(true);
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(false);
  const blogs = pathname === "/blogs";
  const allProjects = [
    ...(projects.pinProjects ?? []),
    ...(projects.otherProjects ?? []),
  ];

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      setIsDark(savedTheme === "dark");
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      const prefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      setIsDark(prefersDark);
      document.documentElement.setAttribute(
        "data-theme",
        prefersDark ? "dark" : "light"
      );
    }
  }, []);

  const handleThemeChange = (checked) => {
    const newTheme = checked ? "dark" : "light";
    setIsDark(checked);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <div className="sticky top-2 z-10 flex w-full items-center justify-center gap-[25px]">
        <div className="flex w-[70%] items-center justify-end rounded-3xl border bg-gray-10/50 px-4 py-2 backdrop-blur-sm sm:w-[95%] sm:justify-center">
          <div className="flex items-center gap-5 sm:gap-8">
            <div className="flex items-center gap-4">
              <ul
                className={`mx-auto w-[90%] flex-col items-center gap-2 rounded-2xl border bg-base-200 p-2 text-base backdrop-blur-sm sm:static sm:w-full sm:flex-row sm:border-transparent sm:bg-transparent sm:p-0 sm:gap-3 ${
                  hideOnMobile ? "hidden" : "flex"
                } sm:flex`}
              >
                <li>
                  <Link href="/#about" className="hover:underline">
                    About
                  </Link>
                </li>

                <NavStar />

                <li className="group relative">
                  <Link href="/projects" className="hover:underline">
                    Projects
                  </Link>

                  <div className="invisible absolute top-full left-1/2 z-40 w-max min-w-44 -translate-x-1/2 rounded-xl border border-base-content/20 bg-base-100 p-2 opacity-0 shadow-lg transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    {allProjects.map((proj, idx) => {
                      const key = getProjectKey(proj);
                      return (
                        <Link
                          key={idx}
                          href={`/projects?project=${key}`}
                          className="block rounded-lg px-3 py-1.5 text-center text-sm font-medium text-base-content hover:bg-base-200 z-100"
                        >
                          {proj.title}
                        </Link>
                      );
                    })}
                  </div>
                </li>

                <NavStar />

                <li>
                  <Link href="/illart" className="hover:underline">
                    Art and Illustration
                  </Link>
                </li>

                <NavStar />

                <li>
                  <Link href="/experience" className="hover:underline">
                    Experience
                  </Link>
                </li>

                <NavStar />

                <li>
                  <Link href="/cutebonus" className="hover:underline">
                    Bonus
                  </Link>
                </li>
              </ul>
            </div>

        {/*
            <div className="flex items-center gap-2">
              <button
                className="flex sm:hidden"
                onClick={() => {
                  setHideOnMobile(!hideOnMobile);
                }}
              >
                <span className="material-symbols-outlined">menu</span>
              </button>
              <button className="flex">
                <label className="toggle text-base-content toggle-sm">
                  <input
                    type="checkbox"
                    checked={isDark}
                    onChange={(e) => handleThemeChange(e.target.checked)}
                    className="theme-controller"
                  />

                  <svg
                    aria-label="sun"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="12" cy="12" r="4"></circle>
                      <path d="M12 2v2"></path>
                      <path d="M12 20v2"></path>
                      <path d="m4.93 4.93 1.41 1.41"></path>
                      <path d="m17.66 17.66 1.41 1.41"></path>
                      <path d="M2 12h2"></path>
                      <path d="M20 12h2"></path>
                      <path d="m6.34 17.66-1.41 1.41"></path>
                      <path d="m19.07 4.93-1.41 1.41"></path>
                    </g>
                  </svg>

                  <svg
                    aria-label="moon"
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                  >
                    <g
                      strokeLinejoin="round"
                      strokeLinecap="round"
                      strokeWidth="2"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                    </g>
                  </svg>
                </label>
              </button>
            </div>

            */}
          </div>
        </div>
      </div>
    </>
  );
}
