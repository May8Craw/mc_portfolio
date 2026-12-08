import React from "react";
import { experience, seo } from "@/data/data";

export const metadata = {
    title: `Experiences | ${seo.title}`,
    description: "Explore a curated collection of web development projects built with Next.js, React, and modern web technologies.",
    keywords: "projects, web development, Next.js, React, JavaScript, portfolio"
};

function Experience() {
    return (
        <>
            <div className="mt-10 scroll-mt-14 px-4 sm:px-6" id="experience">
                <h2 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
                    ⋆.˚✮  Work Experience  ✮˚.⋆
                </h2>
                <div className="mt-6 flex flex-col">
                    <ol className="relative ml-14 sm:ml-16 space-y-8 border-l-2 border-base-content/20">
                        {experience.map((item, index) => (
                            <li key={index} className="relative min-h-12 pl-5 sm:pl-6">
                                {/* LEFT PICTURE */}
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.imageAlt ?? item.title}
                                        className="absolute -left-14 sm:-left-16 top-0 size-11 sm:size-12 rounded-lg object-cover border border-base-content/15"
                                    />
                                ) : (
                                    <div className="absolute -left-14 sm:-left-16 top-0 size-11 sm:size-12 rounded-lg bg-base-200 border border-base-content/10" />
                                )}

                                {/* DOT ON TIMELINE */}
                                <span className="absolute -left-[7px] top-2 h-3 w-3 rounded-full bg-primary" />

                                {/* ROUNDED BASE-200 CARD */}
                                <div className="rounded-2xl border border-base-content/15 bg-base-200 p-4 sm:p-5">
                                    <time className="text-xs font-medium text-base-content/75">
                                        {item.date}
                                    </time>

                                    <h3 className="mt-0.5 text-lg font-semibold text-base-content">
                                        {item.title}
                                    </h3>

                                    <h4 className="text-sm font-semibold text-base-content/90">
                                        {item.role}
                                    </h4>

                                    <p className="mt-1.5 text-sm leading-relaxed text-base-content/80">
                                        {item.description}
                                    </p>

                                    {/* SKILLS */}
                                    {item.skills && item.skills.length > 0 && (
                                        <div className="mt-4 pt-3 border-t border-base-content/10">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-base-content/60">
                                                Skills
                                            </h4>
                                            <ul className="mt-2 space-y-1.5 text-sm">
                                                {item.skills.map((skill, skillIndex) => (
                                                    <li
                                                        key={skillIndex}
                                                        className="flex items-start gap-2.5 leading-snug"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className="mt-0.5 shrink-0 text-xs text-primary"
                                                        >
                                                            ✦
                                                        </span>
                                                        <div>
                                                            <span className="font-semibold text-base-content">
                                                                {skill.name}:{" "}
                                                            </span>
                                                            <span className="text-base-content/80">
                                                                {skill.description}
                                                            </span>
                                                        </div>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </div>
        </>
    );
}

export default Experience;
