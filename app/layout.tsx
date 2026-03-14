import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bet Buddy",
  description:
    "Backtest sports betting strategies against historical games and measure performance before betting live.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
