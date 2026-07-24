import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Happy Birthday pandaaaa... ❤️ | A Special Surprise For You",
  description: "An interactive, emotional, and magical birthday surprise website created with love for pandaaaa....",
  keywords: ["Birthday Surprise", "pandaaaa...", "Happy Birthday", "Interactive Celebration"],
  openGraph: {
    title: "Happy Birthday pandaaaa... ❤️",
    description: "A magical interactive birthday surprise created with love for pandaaaa....",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no" />
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="h-full antialiased selection:bg-pink-300 selection:text-pink-900">
        {children}
      </body>
    </html>
  );
}
