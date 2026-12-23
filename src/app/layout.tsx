import type { Metadata, Viewport } from "next";
import { Unbounded, Manrope } from "next/font/google";
import "./globals.css";

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "700", "900"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
});

// Colours the phone's browser bar to match the page.
export const viewport: Viewport = { themeColor: "#07030f" };

export const metadata: Metadata = {
  title: "Purple People — школа вокала в Харкові",
  description:
    "Школа вокала Purple People у центрі Харкова: індивідуальні й групові заняття для дітей і дорослих, ансамбль, студія звукозапису. Безкоштовне прослуховування.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="uk" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
