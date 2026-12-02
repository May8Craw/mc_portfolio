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
            <div className="mt-10 scroll-mt-14" id="experience">
                <h2 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
                    ⋆.˚✮  Work Experience  ✮˚.⋆
                </h2>
                <div className="mt-6 flex flex-col">
                    <ol className="relative ml-20 space-y-10 border-l-2 border-gray-200 dark:border-gray-500">
                        {experience.map((item, index) => (
                            <li key={index} className="relative min-h-14 pl-6">
                                {/* LEFT PICTURE */}
                                {item.image ? (
                                    <img
                                        src={item.image}
                                        alt={item.imageAlt ?? item.title}
                                        className="absolute -left-20 top-0 size-14 rounded-lg object-cover border border-base-content/10"
                                    />
                                ) : (
                                    <div className="absolute -left-20 top-0 size-14 rounded-lg bg-base-200" />
                                )}

                                {/* DOT AND LINE AND DESCRIPTION */}
                                <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-base-content" />

                                {/* ROUNDED BASE-200 CARD */}
                                <div className="rounded-2xl border border-base-content/15 bg-base-200 p-4">
                                    <time className="text-xs font-medium text-base-content/80">
                                        {item.date}
                                    </time>

                                    <h3 className="text-lg font-semibold text-base-content">
                                        {item.title}
                                    </h3>

                                    <h4 className="text-sm font-semibold text-base-content">
                                        {item.role}
                                    </h4>

                                    <p className="mt-0.5 text-sm text-base-content/80">
                                        {item.description}
                                    </p>

                                    {/* SKILLS */}
                                    {item.skills && item.skills.length > 0 && (
                                        <div className="mt-5">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-base-content/60">
                                                Skills
                                            </h4>
                                            <ul className="mt-2 space-y-1 text-sm">
                                                {item.skills.map((skill, skillIndex) => (
                                                    <li
                                                        key={skillIndex}
                                                        className="flex items-start gap-3 leading-snug"
                                                    >
                                                        <span
                                                            aria-hidden="true"
                                                            className="mt-0.5 shrink-0 text-xs text-base-content/70"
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
