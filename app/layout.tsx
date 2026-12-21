import type { Metadata } from "next";
import { Geist, Geist_Mono, Fraunces } from "next/font/google";
import MuiRegistryProvider from "./theme-registry";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// A serif with real optical range: used for poem titles and the poem body.
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Poetry",
    template: "%s · Poetry",
  },
  description:
    "Poems written and shared by Michael — quiet pieces about night, beginnings, and the space between them.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${fraunces.variable}`}
    >
      <body>
        <MuiRegistryProvider>{children}</MuiRegistryProvider>
      </body>
    </html>
  );
}
