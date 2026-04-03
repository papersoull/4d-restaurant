import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "3D Food Menu Experience",
  description: "Interactive 3D restaurant menu with ingredient exploration"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
