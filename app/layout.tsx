import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const gellix = localFont({
  src: [
    {
      path: "../public/fonts/Gellix-Regular.woff",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Gellix-Medium.woff",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/Gellix-Bold.woff",
      weight: "700",
      style: "normal",
    },
  ],
  display: "swap",
  fallback: ["Arial", "sans-serif"],
});

export const metadata: Metadata = {
  title: "Alma frontend assessment",
  description: "Built by Chauncey Daniels",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${gellix.className} antialiased`}>{children}</body>
    </html>
  );
}
