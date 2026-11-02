import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Svobodaverse · HeartStone & First Breath",
  description: "Private connected study and journey editions of Svobodaverse.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
