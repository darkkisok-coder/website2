
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GameHub | Your Gaming Community",
  description: "Play games, compete and join the GameHub community.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
