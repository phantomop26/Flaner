import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Flaner - NYC Art Discovery & Investment Platform",
  description: "Discover galleries, artists, and investment opportunities in the NYC art scene",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} h-full antialiased scroll-smooth`}
      data-scroll-behavior="smooth"
      style={{ colorScheme: "light" }}
    >
      <head>
        <meta name="view-transition" content="same-origin" />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

