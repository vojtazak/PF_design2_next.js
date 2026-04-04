import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PlayFight.cz",
  description: "PlayFight je bezpečný prostor pro vědomou práci s tělem a emocemi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs">
      <body>
        {children}
      </body>
    </html>
  );
}
