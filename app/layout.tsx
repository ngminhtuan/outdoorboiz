import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foody Explorer — Restaurants Ho Chi Minh City",
  description: "Browse restaurants in Ho Chi Minh City from Foody.vn",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
