import type { Metadata } from "next";
import "./globals.css";
import { ReactNode } from "react";
import { cn } from "@/libs/util";
import { prompt } from "./fonts";

export const metadata: Metadata = {
    title: "Poker - ขี้ตะโหล่ย",
};

const RootLayout = ({ children }: { children: ReactNode }) => {
    return (
        <>
            <html lang="en" style={{ scrollBehavior: "smooth" }}>
                <body
                    className={cn(
                        "relative w-screen h-screen antialiased overflow-auto",
                        prompt.className,
                    )}
                >
                    <main className="relative flex w-full h-full z-10">
                        {children}
                    </main>
                </body>
            </html>
        </>
    );
};

export default RootLayout;
