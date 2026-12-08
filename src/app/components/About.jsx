import { about } from "../../data/data";

export default function About() {
    return (
        
        <>
            <div className="flex flex-col gap-2 mt-10 scroll-mt-14" id="about">
                <h2 className="flex justify-center rounded-full border border-base-content/20 bg-base-200/70 px-6 py-2 text-2xl font-medium">
                 ⋆.˚✮  About Me  ✮˚.⋆
                </h2>

                <div className="flex gap-2 flex-col mt-6">
                    <p className="text-base text-base-content/80">
                        {about.about}
                    </p>
                    <p className="text-base text-base-content/80">
                        If you have any questions for me or would just like to chat about art, animation, games, or anything else,
                        send me an email at {" "}
                        <a
                            href={`mailto:${about.email}`}
                            className="font-bold hover:underline cursor-pointer"
                        >
                            ~mayacrawford9108@gmail.com
                        </a>{" "}!

                    </p>
                        <div className="mt-4">
                            <img
                                src="images/other/headshot.jpg"
                                alt="My headshot!"
                                className="h-60 w-60 rounded-full object-cover"
                            />
                        </div>

                </div>
            </div>
        </>
    );
}
