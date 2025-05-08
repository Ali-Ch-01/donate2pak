/* eslint-disable @next/next/no-page-custom-font */
// app/layout.tsx

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "To Help Those in Need",
  description: "Pakistan Needs Your Help - Donate Now",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Google Fonts */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Jameel+Noori+Nastaleeq&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased font-inter">
        {children}
      </body>
    </html>
  );
}
