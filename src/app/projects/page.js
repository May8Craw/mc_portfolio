import React from "react";
import { projects, seo } from "@/data/data";
import ProjectClient from "./ProjectClient";

export const metadata = {
  title: `Projects | ${seo.title}`,
  description:
    "Explore a curated collection of web development projects built with Next.js, React, and modern web technologies.",
  keywords: "projects, web development, Next.js, React, JavaScript, portfolio",
};

export default async function ProjectsPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const selectedID = resolvedParams?.project ?? null;

  return <ProjectClient projects={projects} initialID={selectedID} />;
}
