import "./globals.css";
import Navbar from "./components/Navbar";
import StarfieldBackground from "./components/StarfieldBackground";
import { seo } from "@/data/data";
import Footer from "./components/Footer";

export const metadata = {
    title: `${seo.title}`,
    icons: {
        icon: [{ url: "/favicon.ico" }],
    },
    description: `${seo.description}`,
    keywords: `${seo.keywords}`,
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" data-theme="light" data-scroll-behavior="smooth">
            <head>
                <link rel="icon" href="/favicon.ico" />
                <link
                    rel="stylesheet"
                    href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=menu"
                />
                <link
                    href="https://fonts.googleapis.com/css2?family=Rethink+Sans:ital,wght@0,400..800;1,400..800&display=swap"
                    rel="stylesheet"
                ></link>
            </head>
                <body className="relative antialiased overflow-auto bg-neutral-950">
                <StarfieldBackground fullViewport centerColumnWidth={700} parallaxSpeed={.5} />
                    <div className="relative z-10 w-[100%] md:w-[700px] m-auto bg-base-100 text-base-content min-h-screen">
                        <Navbar />
                        {children}
                        <Footer />
                    </div>
                </body>
        </html>
    );
}
