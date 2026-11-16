import type { Metadata } from "next";
import { headers } from "next/headers";
import "./globals.css";
import { RhythmDock } from "./components/RhythmDock";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host?.startsWith("localhost") ? "http" : "https");
  const origin = host ? `${protocol}://${host}` : "https://svobodex.local";
  const description =
    "A Brightfield family communication, learning, care, and discovery prototype.";

  return {
    metadataBase: new URL(origin),
    title: "The SvobodeX Family Field",
    description,
    openGraph: {
      title: "The SvobodeX Family Field",
      description,
      type: "website",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1536,
          height: 1024,
          alt: "SvobodeX twelve-fold family world around a luminous center",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "The SvobodeX Family Field",
      description,
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="/rhythm-dock.css" /></head>
      <body>{children}<RhythmDock /></body>
    </html>
  );
}
