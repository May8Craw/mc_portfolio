import React from "react";
import { artworks, seo } from "@/data/data";
import ArtClient from "./ArtClient";

export const metadata = {
  title: `Art & Illustration | ${seo.title}`,
  description:
    "Browse illustrations, character studies, and visual art pieces with detailed notes.",
  keywords: "art, illustration, digital art, character design, portfolio",
};

export default async function ArtPage({ searchParams }) {
  const resolvedParams = await searchParams;
  const selectedID = resolvedParams?.piece ?? null;

  
    return <ArtClient artworks={artworks} initialID={selectedID} />;

}
