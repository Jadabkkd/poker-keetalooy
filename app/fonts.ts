// app/fonts.ts
import localFont from "next/font/local";

export const prompt = localFont({
    src: [
        // Thin (100) - ถ้าไม่มีให้คอมเมนต์/ลบออก
        {
            path: "fonts/prompt/Prompt-Thin.ttf",
            weight: "100",
            style: "normal",
        },
        {
            path: "fonts/prompt/Prompt-ThinItalic.ttf",
            weight: "100",
            style: "italic",
        },

        // ExtraLight (200)
        {
            path: "/fonts/prompt/Prompt-ExtraLight.ttf",
            weight: "200",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-ExtraLightItalic.ttf",
            weight: "200",
            style: "italic",
        },

        // Light (300)
        {
            path: "/fonts/prompt/Prompt-Light.ttf",
            weight: "300",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-LightItalic.ttf",
            weight: "300",
            style: "italic",
        },

        // Regular (400)
        {
            path: "/fonts/prompt/Prompt-Regular.ttf",
            weight: "400",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-Italic.ttf",
            weight: "400",
            style: "italic",
        },

        // Medium (500)
        {
            path: "/fonts/prompt/Prompt-Medium.ttf",
            weight: "500",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-MediumItalic.ttf",
            weight: "500",
            style: "italic",
        },

        // SemiBold (600)
        {
            path: "/fonts/prompt/Prompt-SemiBold.ttf",
            weight: "600",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-SemiBoldItalic.ttf",
            weight: "600",
            style: "italic",
        },

        // Bold (700)
        {
            path: "/fonts/prompt/Prompt-Bold.ttf",
            weight: "700",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-BoldItalic.ttf",
            weight: "700",
            style: "italic",
        },

        // ExtraBold (800) and Black (900) — ใส่ถ้ามี
        {
            path: "/fonts/prompt/Prompt-ExtraBold.ttf",
            weight: "800",
            style: "normal",
        },
        {
            path: "/fonts/prompt/Prompt-Black.ttf",
            weight: "900",
            style: "normal",
        },
    ], // ปลอดภัยในกรณีที่บางไฟล์ไม่มี
    display: "swap",
    variable: "--font-prompt",
});

export const trirong = localFont({
  src: [
    // Thin (100)
    { path: "./fonts/trirong/Trirong-Thin.ttf", weight: "100", style: "normal" },
    { path: "./fonts/trirong/Trirong-ThinItalic.ttf", weight: "100", style: "italic" },

    // ExtraLight (200)
    { path: "./fonts/trirong/Trirong-ExtraLight.ttf", weight: "200", style: "normal" },
    { path: "./fonts/trirong/Trirong-ExtraLightItalic.ttf", weight: "200", style: "italic" },

    // Light (300)
    { path: "./fonts/trirong/Trirong-Light.ttf", weight: "300", style: "normal" },
    { path: "./fonts/trirong/Trirong-LightItalic.ttf", weight: "300", style: "italic" },

    // Regular (400)
    { path: "./fonts/trirong/Trirong-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/trirong/Trirong-Italic.ttf", weight: "400", style: "italic" },

    // Medium (500)
    { path: "./fonts/trirong/Trirong-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/trirong/Trirong-MediumItalic.ttf", weight: "500", style: "italic" },

    // SemiBold (600)
    { path: "./fonts/trirong/Trirong-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/trirong/Trirong-SemiBoldItalic.ttf", weight: "600", style: "italic" },

    // Bold (700)
    { path: "./fonts/trirong/Trirong-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/trirong/Trirong-BoldItalic.ttf", weight: "700", style: "italic" },

    // ExtraBold (800)
    { path: "./fonts/trirong/Trirong-ExtraBold.ttf", weight: "800", style: "normal" },
    { path: "./fonts/trirong/Trirong-ExtraBoldItalic.ttf", weight: "800", style: "italic" },

    // Black (900)
    { path: "./fonts/trirong/Trirong-Black.ttf", weight: "900", style: "normal" },
    { path: "./fonts/trirong/Trirong-BlackItalic.ttf", weight: "900", style: "italic" },
  ],
  display: "swap",
  variable: "--font-trirong",
});


export const readexPro = localFont({
    src:[
        {
            path:"./fonts/readexPro/ReadexPro-ExtraLight.ttf",
            weight:"200",
            style:"normal"
        },
        {
            path:"./fonts/readexPro/ReadexPro-Light.ttf",
            weight:"300",
            style:"normal"
        },
        {
            path:"./fonts/readexPro/ReadexPro-Regular.ttf",
            weight:"400",
            style:"normal"
        },
        {
            path:"./fonts/readexPro/ReadexPro-Medium.ttf",
            weight:"500",
            style:"normal"
        },
        {
            path:"./fonts/readexPro/ReadexPro-SemiBold.ttf",
            weight:"600",
            style:"normal"
        },
        {
            path:"./fonts/readexPro/ReadexPro-Bold.ttf",
            weight:"700",
            style:"normal"
        }
    ],
    display:"swap",
    variable:"--font-readex"
})