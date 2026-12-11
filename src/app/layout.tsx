import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hoang (Milo) · Software Engineer",
  description: "Meet Hoang (Milo), a software engineer who builds things for runners, traders, and people in long-distance relationships.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
