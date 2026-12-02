"use client";

import React, { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";


export default function ArtClient({ artworks = [], initialID = null }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const activeParam = searchParams.get("piece") ?? initialID ?? null;

  const findPiece = (param) => {
    if (!param) return null;
    const normalized = encodeURIComponent(
      decodeURIComponent(param).trim().toLowerCase()
    );
    return (
      artworks.find(
        (piece) => getArtKey(piece) === param || getArtKey(piece) === normalized
      ) ?? null
    );
  };

  const [selectedPiece, setSelectedPiece] = useState(() =>
    findPiece(activeParam)
  );

  useEffect(() => {
    setSelectedPiece(findPiece(activeParam));
  }, [activeParam]);

  function getArtKey(piece) {
  return encodeURIComponent(piece.id ?? piece.title.trim().toLowerCase());
}

  const openPiece = (piece) => {
    const key = getArtKey(piece);
    setSelectedPiece(piece);
    router.replace(`/illart?piece=${key}`, { scroll: false });
  };

  const closePiece = () => {
    setSelectedPiece(null);
    router.replace("/illart", { scroll: false });
  };

  return (
    <div className="mt-5 w-[100%] p-4 md:w-[700px]">
      <main className="flex flex-col gap-4">
        <h1 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
          ⋆.˚✮  Art &amp; Illustration  ✮˚.⋆
        </h1>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {artworks.map((piece, idx) => {
            const imgSrc =
              typeof piece.image === "string" ? piece.image : piece.src;
            return (
              <button
                type="button"
                key={idx}
                onClick={() => openPiece(piece)}
                className="group flex flex-col text-left cursor-pointer focus:outline-none"
              >
                <div className="aspect-square w-full overflow-hidden rounded-xl border-2 border-base-content/20 transition-all duration-200 group-hover:scale-[1.02] group-hover:border-base-content/80">
                  <img
                    src={imgSrc}
                    alt={piece.alt || piece.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                {piece.caption && (
                  <p className="mt-1.5 line-clamp-2 px-0.5 text-center text-xs text-base-content/80">
                    {piece.caption}
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </main>

      {selectedPiece && (
        <div
          onClick={closePiece}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-base-content/20 bg-base-100 p-6 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <h2 className="text-xl font-semibold text-base-content">
                {selectedPiece.title}
              </h2>
              <button
                type="button"
                onClick={closePiece}
                aria-label="Close artwork modal"
                className="cursor-pointer rounded-lg border border-base-content/20 px-3 py-1 text-sm hover:bg-base-200"
              >
                ✕
              </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-base-content/15 bg-base-200/40">
              <img
                src={
                  typeof selectedPiece.image === "string"
                    ? selectedPiece.image
                    : selectedPiece.src
                }
                alt={selectedPiece.alt || selectedPiece.title}
                className="max-h-[55vh] w-full object-contain"
              />
            </div>

            {selectedPiece.caption && (
              <p className="mt-3 text-xs text-center font-medium text-base-content/65">
                {selectedPiece.caption}
              </p>
            )}

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-base-content/85 sm:text-base">
              {(selectedPiece.description || "").split("\n\n").map((para, i) => (
                <p key={i} className="whitespace-pre-line">
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
