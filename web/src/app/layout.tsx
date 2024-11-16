import type {Metadata, ResolvingMetadata, Viewport} from "next";
import {Inter} from "next/font/google";
import "./globals.css";
import React from "react";

const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

type Props = {
    params: Promise<{ id: string }>
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export async function metadata(
    { params, searchParams }: Props,
    parent: ResolvingMetadata,
): Promise<Metadata> {
    return {
        title: "Crime RP",
        description: "Oficiální web serveru Crime RP!",
        manifest: 'https://crimeroleplay.cz/manifest/crime-roleplay-app-manifest.webmanifest',
        icons: {
            icon: [
                { url: "https://crimeroleplay.cz/icons/icon-prerendered-full-1024.png", sizes: "1024x1024", type: "image/png" },
                { url: "https://crimeroleplay.cz/icons/icon-prerendered-full-512.png", sizes: "512x512", type: "image/png" },
                { url: "https://crimeroleplay.cz/icons/icon-prerendered-full-256.png", sizes: "256x256", type: "image/png" },
                { url: "https://crimeroleplay.cz/icons/icon-prerendered-full-128.png", sizes: "128x128", type: "image/png" },
                { url: "https://crimeroleplay.cz/icons/icon-prerendered-full-64.png", sizes: "64x64", type: "image/png" }
            ],
            shortcut: ["https://crimeroleplay.cz/icons/icon-prerendered-full-64.png"],
        },
    }
}

export const viewport: Viewport = {
    themeColor: "#d4180b"
}

export default function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
        <head>
            <link
                href="https://fonts.googleapis.com/css2?family=Noto+Sans+Mono:wght@100..900&amp;display=swap"
                rel="stylesheet"
            />
            <link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined" rel="stylesheet"/>
            <link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Rounded" rel="stylesheet"/>
            <link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Rounded" rel="stylesheet"/>
        </head>
        <body className={`${inter.className}`}>{children}</body>
        </html>
    );
}
