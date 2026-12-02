
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Women in Technology | Ahsaniyahsm",
  description:
    "Personal brand and collaboration platform by Ahsaniyahsm. Empower. Collaborate. Grow.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
