import type { Metadata } from "next";
import "@/styles/tailwind.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "DelhiBullion — Live Gold, Silver & Diamond Prices in Delhi",
  description:
    "Compare real-time gold (24K, 22K), silver, platinum, and diamond prices from verified jewellers across Delhi. Find the best bullion rates near you.",
  keywords:
    "gold rate Delhi today, silver price Delhi, jewellers Delhi, bullion price comparison, 24k gold rate, 22k gold rate",
  openGraph: {
    title: "DelhiBullion — Best Gold & Silver Prices in Delhi",
    description:
      "Live comparison of gold, silver, platinum & diamond prices from Delhi jewellers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;0,9..40,800;1,9..40,400&family=IBM+Plex+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />

        <script type="module" async src="https://static.rocket.new/rocket-web.js?_cfg=https%3A%2F%2Fdelhibulli8341back.builtwithrocket.new&_be=https%3A%2F%2Fappanalytics.rocket.new&_v=0.1.17" />
        <script type="module" defer src="https://static.rocket.new/rocket-shot.js?v=0.0.2" /></head>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "14px",
            },
          }}
          richColors
        />
      </body>
    </html>
  );
}