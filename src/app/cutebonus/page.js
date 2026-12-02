"use client";

import React, { useRef } from "react";
import StarfieldBackground from "../components/StarfieldBackground";

const BONUS_CARDS = [
  {
    id: 1,
    question: "Do you have any pets?",
    answer:
      "I have one dog named Willow! In the future, I would love to see what it is like to have cats, but currently some of my family members are allergic.",
    image: "/images/questions/willow.jpg",
    imageAlt: "My dog, Willow! She's a black Shih Tzu",
  },
  {
    id: 2,
    question: "What's your favorite club at your university?",
    answer:
      "I really enjoyed my time being an exec member for DPAD, Duke's Game Design club. We do a lot of fun activities throughout the year, such as game jams, game tournaments, escape rooms, and arcade visits. They're always a lot of fun!",
    image: "/images/questions/groupphoto.jpg",
    imageAlt: "DPAD Visit to an escape room for Halloween",
  },
];

export default function CuteBonus() {
  const tabContainerRef = useRef(null);

  return (
    <section
      ref={tabContainerRef}
      className="relative min-h-screen w-full overflow-x-clip"
    >
      <StarfieldBackground targetRef={tabContainerRef} minGapPx={120} />

      <div className="relative z-10 mx-auto max-w-4xl px-4 py-10">
        <h1 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
          ⋆.˚✮  Bonus: Q &amp; A  ✮˚.⋆
        </h1>

        <p className="mt-4 text-center text-sm text-base-content/80">
          Ask me some questions through email! I might add some of the answers here :D
        </p>

        <div className="mt-8 space-y-8">
          {BONUS_CARDS.map((card, index) => (
            <article
              key={card.id}
              style={{ animationDelay: `${index * 0.9}s` }}
              className="animate-star-float motion-reduce:animate-none rounded-2xl border border-base-content/15 bg-base-200/90 p-5 shadow-sm"
            >
              {/* QUESTION */}
              <div className="rounded-xl border border-primary/25 bg-primary/15 px-3.5 py-2">
                <h2 className="text-base font-semibold text-primary">
                  {card.question}
                </h2>
              </div>

              {/* ANSWER/RESPONSE */}
              <p className="mt-3 text-sm leading-relaxed text-base-content/85">
                {card.answer}
              </p>

              {/* ONE IMAGE TO MATCH THE Q/A */}
              {card.image && (
                <img
                    src={card.image}
                    alt={card.imageAlt ?? card.question}
                    className="mt-4 h-auto w-full rounded-xl border border-base-content/10"
                />
                )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
