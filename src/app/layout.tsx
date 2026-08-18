import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Windsor Plumbing & Heating | Demo Website",
  description: "A portfolio demonstration website for a local plumbing and heating business.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en"><body>{children}</body></html>
  );
}
