import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Younes Bounoua | Full Stack Developer & Architect",
  description: "Explore the modern, high-performance portfolio of Younes Bounoua. Full Stack Developer specializing in Next.js, React, Node.js, Laravel, and scalable web architectures.",
  keywords: [
    "Younes Bounoua",
    "Full Stack Developer",
    "Software Architect",
    "Next.js",
    "React",
    "Laravel",
    "Node.js",
    "TypeScript",
    "Web Engineering"
  ],
  authors: [{ name: "Younes Bounoua" }],
  openGraph: {
    title: "Younes Bounoua | Full Stack Developer & Architect",
    description: "Explore the modern interactive portfolio of Younes Bounoua. High-performance Next.js and Laravel applications.",
    url: "https://younesbounoua.dev",
    siteName: "Younes Bounoua Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Younes Bounoua | Full Stack Developer & Architect",
    description: "Explore the modern interactive portfolio of Younes Bounoua.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

